const superagent = require('superagent');
module.exports = (app) => {
  /**
   * 基础服务
   * @param {object} app Koa实例
   * 提供service的基础方法
   */
  return class BaseService {
    constructor() {
      this.app = app;
      this.config = app.config;
      this.superagent = superagent;
    }
  };
};
