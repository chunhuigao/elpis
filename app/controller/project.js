module.exports = (app) => {
  const BaseController = require('./base')(app);
  return class projectController extends BaseController {
    /**
     * 获取项目列表
     * @param {*} ctx
     */
    async getProjectList(ctx) {
      const { project: projectService } = app.service;
      const res = await projectService.getProjectList();
      this.success(ctx, res);
    }

    async postProjectList(ctx) {
      const { project: projectService } = app.service;
      const res = await projectService.getProjectList();
      app.logger.info(res);
      this.success(ctx, res);
    }

    async getTableList(ctx) {
      const { project: projectService } = app.service;
      const res = await projectService.getTableList();
      this.success(ctx, res);
    }
  };
};
