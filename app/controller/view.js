module.exports = (app) => {
  return class Controller {
    constructor(ctx) {
      this.ctx = ctx;
    }

    /**
     * 渲染页面
     * @param {*} template
     */
    randerPage(ctx) {
      ctx.render(`output/entry.${ctx.params.page}`, {
        name: app.options.name,
        env: app.env.getCurrentEnv(),
      });
    }
  };
};
