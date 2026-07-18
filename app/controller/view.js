module.exports = (app) => {
  return class Controller {
    /**
     * 渲染页面
     * @param {*} template
     */
    async randerPage(ctx) {
      await ctx.render(`output/entry.${ctx.params.page}`, {
        name: app.options.name,
        env: app.env.getCurrentEnv(),
      });
    }
  };
};
