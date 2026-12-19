import { parseJapanProduct, type JapanProduct } from './japan-product';
import type { TaiwanProductResult } from './taiwan-product';

type Success = { status: 'ready'; product: JapanProduct; time: number };
export type JapanResult = Success | { status: 'busy' | 'failed' | 'blocked' | 'limited' };
export type Session = { blocked?: boolean; started?: number; cache: Record<string, Success> };
export interface JapanStore {
  read(): Promise<Session>;
  save(state: Session): Promise<void>;
  deadline(): Promise<number | undefined>;
  setDeadline(time: number | null): Promise<void>;
}

export function japanNumber(result: TaiwanProductResult) {
  return result.status === 'ready' && result.product.isHare ? result.product.japanProductNumber : null;
}

export function validMessage(message: unknown, sender: string | undefined, popup: string) {
  return sender === popup && typeof message === 'string' && /^\d+$/.test(message);
}

const fiveMinutes = 300_000;

function pauseUntil(header: string | null) {
  const now = Date.now();
  const end = header && /^\d+$/.test(header) ? now + Number(header) * 1000 : Date.parse(header ?? '');
  return Math.min(Number.MAX_SAFE_INTEGER, Math.max(now + fiveMinutes, end || 0));
}

export function createJapanQuery(store: JapanStore, request: typeof fetch) {
  let active: { id: string; result: Promise<JapanResult> } | undefined;
  let gate = Promise.resolve();
  let session: Session | undefined;
  let limitedUntil = 0;

  async function load(id: string, state: Session): Promise<JapanResult> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10_000);
    try {
      const response = await request('https://www.dot-st.com/async/cb/item/main/?itemCd=' + id + '&shopDir=hare', {
        method: 'GET', credentials: 'omit', redirect: 'error', cache: 'no-store', signal: controller.signal,
      });
      if (response.status === 429) {
        limitedUntil = pauseUntil(response.headers.get('Retry-After'));
        await store.setDeadline(limitedUntil);
        return { status: 'limited' };
      }
      if ([401, 403].includes(response.status) || response.headers.get('cf-mitigated') === 'challenge') {
        state.blocked = true;
        await store.save(state);
        return { status: 'blocked' };
      }
      const body = await response.text();
      if (/^\s*</.test(body) && /captcha|challenge|verify you are human|access denied|ロボット|人機驗證|just a moment/i.test(body)) {
        state.blocked = true;
        await store.save(state);
        return { status: 'blocked' };
      }
      const product = response.ok ? parseJapanProduct(JSON.parse(body), id) : null;
      if (!product) return { status: 'failed' };
      const result: Success = { status: 'ready', product, time: Date.now() };
      state.cache['hare:' + id] = result;
      await store.save(state);
      return result;
    } finally {
      clearTimeout(timer);
    }
  }

  // Serialize admission only. A different product must never wait for the network.
  async function admit(id: string): Promise<{ result: JapanResult | Promise<JapanResult> }> {
    if (!/^\d+$/.test(id)) return { result: { status: 'failed' } };
    const until = limitedUntil || await store.deadline();
    if (until && until > Date.now()) return { result: { status: 'limited' } };
    if (until) {
      await store.setDeadline(null);
      limitedUntil = 0;
    }
    const state = session ??= await store.read();
    if (limitedUntil > Date.now()) return { result: { status: 'limited' } };
    if (state.blocked) return { result: { status: 'blocked' } };
    let dirty = false;
    for (const [key, entry] of Object.entries(state.cache)) {
      if (Date.now() - entry.time >= fiveMinutes) {
        delete state.cache[key];
        dirty = true;
      }
    }
    const hit = state.cache['hare:' + id];
    if (dirty && !active) await store.save(state);
    if (hit) return { result: hit };
    if (active?.id === id) return active;
    if (active || (state.started !== undefined && Date.now() - state.started < 3000)) {
      return { result: { status: 'busy' } };
    }
    const pending = load(id, state);
    state.started = Date.now();
    const result = Promise.allSettled([pending, store.save(state)]).then(([reply]): JapanResult =>
      reply.status === 'fulfilled' ? reply.value : { status: 'failed' },
    ).finally(() => { active = undefined; });
    active = { id, result };
    return active;
  }

  return (id: string): Promise<JapanResult> => {
    const admission = gate.then(() => admit(id));
    gate = admission.then(() => undefined, () => undefined);
    return admission.then(({ result }) => result).catch(() => ({ status: 'failed' as const }));
  };
}
