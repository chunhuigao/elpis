import { createApp } from 'vue';

// 引入ElementPlus
import ElementPlus from 'element-plus';
import 'element-plus/theme-chalk/index.css';
import pinia from '@store/index.js';
import { createRouter, createWebHashHistory } from 'vue-router';
import '@assets/custom.css';

/**
 * 初始化页面
 * 所有Vue页面的入口
 * 接收第三方依赖包，如ElementPlus、pinia、路由等
 */
export default (pageComponent, { routes = [], libs = [] } = {}) => {
  const app = createApp(pageComponent);

  // 使用ElementPlus
  app.use(ElementPlus);

  // 使用pinia
  app.use(pinia);

  // 引入第三方依赖包
  if (libs.length) {
    for (let i = 0; i < libs.length; i++) {
      app.use(libs[i]);
    }
  }

  // 引入路由
  const router = createRouter({
    history: createWebHashHistory(),
    routes,
  });

  // 如果有路由，使用路由
  if (routes.length) {
    app.use(router);
    router.isReady().then(() => {
      app.mount('#root');
    });
  } else {
    app.mount('#root');
  }
};
