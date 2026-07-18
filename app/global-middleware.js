const path = require('path');

module.exports = (app) => {
  // 模版渲染引擎
  const koaNumJucks = require('koa-nunjucks-2');
  app.use(
    koaNumJucks({
      ext: 'tpl',
      path: path.join(process.cwd(), './app/public'),
      nunjucksConfig: {
        autoescape: true,
        watch: true,
      },
    }),
  );
};
