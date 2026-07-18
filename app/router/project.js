module.exports = (app, router) => {
  const { project: projectController } = app.controllers;
  router.get(
    '/api/project/list',
    projectController.getProjectList.bind(projectController),
  );
  router.post(
    '/api/project/list',
    projectController.postProjectList.bind(projectController),
  );
};
