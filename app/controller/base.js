module.exports = (app) => {
  return class BaseController {
    /**
     * 统一处理 controller 基础逻辑
     */
    constructor() {
      this.app = app;
      this.config = app.config;
      this.service = app.service;
    }

    /**
     * 统一处理成功响应格式
     * @param {object} ctx
     * @param {object} data
     * @param {object} matedata
     */
    success(ctx, data = {}, matedata = {}) {
      ctx.status = 200;
      ctx.body = {
        success: true,
        data,
        matedata,
      };
    }
    /**
     * 统一处理失败响应格式
     * @param {object} ctx
     * @param {object} message
     * @param {object} matedata
     */
    fail(ctx, message = 'error', code) {
      ctx.status = 400;
      ctx.body = {
        success: false,
        message,
        code,
      };
    }
  };
};
