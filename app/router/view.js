module.exports = (app, router) => {
  const { view: viewController } = app.controllers;

  // 当用户输入ip:port/view/:page时，能渲染对应的页面
  router.get('/view/:page', viewController.randerPage.bind(viewController));
};
