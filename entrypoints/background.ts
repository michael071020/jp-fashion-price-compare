import { defineBackground } from 'wxt/utils/define-background';
import { browser } from 'wxt/browser';
import { createJapanQuery, validMessage, type Session } from '../utils/japan-query';

export default defineBackground(() => {
  const { session, local } = browser.storage;
  const query = createJapanQuery({
    read: async () => (await session.get('japan')).japan as Session | undefined ?? { cache: {} },
    save: (japan) => session.set({ japan }),
    deadline: async () => (await local.get('pauseUntil')).pauseUntil as number | undefined,
    setDeadline: (pauseUntil) => pauseUntil === null ? local.remove('pauseUntil') : local.set({ pauseUntil }),
  }, fetch.bind(globalThis));

  browser.runtime.onMessage.addListener((message, sender, respond) => {
    if (sender.id !== browser.runtime.id || sender.tab ||
        !validMessage(message, sender.url, browser.runtime.getURL('/popup.html'))) return false;
    void query(message).then(respond);
    return true;
  });
});
