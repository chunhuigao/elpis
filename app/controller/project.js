module.exports = (app) => {
  return class projectController {
    /**
     * 获取项目列表
     * @param {*} ctx
     */
    async getProjectList(ctx) {
      const { project: projectService } = app.service;
      const res = await projectService.getProjectList();
      ctx.status = 200;
      ctx.body = {
        success: true,
        data: res,
        message: '获取项目列表成功',
      };
    }
  };
};
