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
    description: '日牌比價工具，目前可查看台灣 andST 商品名稱、售價和規格供貨狀態。',
    permissions: ['activeTab', 'scripting'],
    action: {
      default_title: '日牌比價',
    },
  },
});
