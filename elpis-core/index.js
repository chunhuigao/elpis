const Koa = require('koa');

const path = require('path');
// 主要是解决不同环境中路径分隔符不同的问题
const { sep } = path;

const env = require('./env');

const middlewareLoader = require('./loader/middleware');

const routerSchemeLoader = require('./loader/router-scheme');

const routerLoader = require('./loader/router');

const serviceLoader = require('./loader/service');

const configLoader = require('./loader/config');

const extendLoader = require('./loader/extend');

const controllerLoader = require('./loader/controller');

module.exports = {
  start(options = {}) {
    const app = new Koa();
    app.options = options;

    // 基础路径
    app.baseDir = process.cwd();

    // 业务路径
    app.businessDir = path.resolve(app.baseDir, `.${sep}app`);

    // 初始化环境配置
    app.env = env(app);

    // 加载中间件
    middlewareLoader(app);

    // 加载路由方案
    routerSchemeLoader(app);
    console.log('app.routerScheme', app.routerScheme);

    // 加载控制器
    controllerLoader(app);
    console.log('app.controllers', app.controllers);

    // 加载服务
    serviceLoader(app);
    console.log('app.service', app.service);

    // 加载配置
    configLoader(app);
    console.log('app.config', app.config);

    // 加载扩展
    extendLoader(app);
    console.log('app.extend', app.extend);

    // 注册全局中间件

    try {
      require(`${app.businessDir}${sep}global-middleware.js`)(app);
    } catch (error) {
      console.log('global-middleware load error', error);
    }

    // 注册路由，小细节，路由要最后加载
    routerLoader(app);

    console.log('elpis-core start');

    const ip = process.env.IP || '0.0.0.0';
    const port = process.env.port || 3001;
    app.listen(port, ip, () => {
      console.log(`Server is running on http://${ip}:${port}`);
    });
  },
};
