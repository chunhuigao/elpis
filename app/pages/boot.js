import { createApp } from 'vue';

// 引入ElementPlus
import ElementPlus from 'element-plus';
import 'element-plus/theme-chalk/index.css';

/**
 * 初始化页面
 * 所有Vue页面的入口
 */
export default (pageComponent) => {
  const app = createApp(pageComponent);

  // 使用ElementPlus
  app.use(ElementPlus);

  app.mount('#root');
};
