import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {
    configProvider: {},
    theme: {
      token: {
        // colorPrimary: '#ff6000',
        // dark: true,
        // compact: true,
        // borderRadius: 15,
      },
    },
  },
  access: {},
  initialState: {},
  model: {},
  dva: {},
  request: {},
  proxy: {
    '/api': {
      // target: 'http://127.0.0.1:7001',
      target: 'https://defeng.shenzhiyong.com.cn',
      // target: 'https://travel.shenzhiyong.com.cn',
      changeOrigin: true,
      pathRewrite: { '^/api': '/api' },
      secure: false, //配置关闭证书签名验证
    }
  },
  layout: {
    title: '德丰航运',
  },

  routes: [
    {
      path: '/',
      redirect: '/home',
    },
    {
      name: '登录',
      path: '/login',
      component: './Login',
      hideInMenu: true,
      layout: false,
    },
    {
      name: '首页',
      path: '/home',
      component: './Home',
    },
    {
      name: '轮播图设置',
      path: '/banner',
      component: './Banner',
    },
    {
      name: '客户留言',
      path: '/message',
      component: './Message',
    },

    {
      name: '优势项目',
      path: '/project',
      component: './Project',
    },
    {
      name: '船舶信息',
      path: '/ship',
      component: './Ship',
    },

  ],
  npmClient: 'pnpm',
});

