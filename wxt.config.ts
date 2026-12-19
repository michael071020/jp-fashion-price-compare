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
    description: '日牌比價工具，查看台灣 andST 商品資訊，依貨號核對 HARE 日本售價與庫存。',
    permissions: ['activeTab', 'scripting', 'storage'],
    host_permissions: ['https://www.dot-st.com/*'],
    action: {
      default_title: '日牌比價',
    },
  },
});
