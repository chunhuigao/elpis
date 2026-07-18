const path = require('path');

module.exports = (app) => {
  // 静态文件服务
  const koaStatic = require('koa-static');
  app.use(koaStatic(path.resolve(process.cwd(), './app/public')));

  // 模版渲染引擎
  const koaNumJucks = require('koa-nunjucks-2');
  app.use(
    koaNumJucks({
      ext: 'tpl',
      path: path.resolve(process.cwd(), './app/public'),
      nunjucksConfig: {
        noCache: true,
        trimBlocks: true,
      },
    }),
  );

  // 引入 ctx.body 解析中间件
  const koaBodyParser = require('koa-bodyparser');
  app.use(
    koaBodyParser({
      enableTypes: ['json', 'form', 'text'],
      formLimit: '1000mb',
    }),
  );

  // 引入异常处理中间件
  app.use(app.middlewares.errorHandle);

  // 引入参数验证中间件
  app.use(app.middlewares.appSignVerify);

  // 引入参数验证中间件
  app.use(app.middlewares.appParamsVerify);
};
