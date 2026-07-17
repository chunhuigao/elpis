const KoaRouter = require('koa-router');

/**
 *
 * @param {object} app Koa实例
 * router loader
 *
 * 解析router目录下的所有文件，挂载到KoaRouter中
 */

const path = require('path');
const glob = require('glob');
const sep = path.sep;
module.exports = (app) => {
  // 找到路由文件路径
  const routerDir = path.resolve(app.businessDir, `.${sep}router`);
  // 实例化 KoaRouter
  const router = new KoaRouter();

  // 注册所有路由
  const fileList = glob.sync(path.resolve(routerDir, '.${sep}**${sep}**.js'));

  // 遍历所有文件，加载到router中
  (fileList || []).forEach((file) => {
    // 挂载到router中
    require(path.resolve(file))(app, router);
  });
  // 路由兜底
  router.get('*', (ctx, next) => {
    ctx.status = 302;
    ctx.redirect(app.options.homePage ?? '/');
  });
  // 路由注册到app上
  app.use(router.routes());
  app.use(router.allowedMethods());
};
