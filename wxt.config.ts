import { defineConfig } from 'wxt';

export default defineConfig({
  manifestVersion: 3,
  modules: ['@wxt-dev/module-react'],
  imports: false,
  webExt: {
    disabled: true,
  },
  manifest: {
    name: '日牌比價',
    description: 'HARE 台日比價工具；目前提供基本介面，商品查價功能尚未開放。',
    action: {
      default_title: '日牌比價',
    },
  },
});
