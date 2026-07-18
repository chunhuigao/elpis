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
};
