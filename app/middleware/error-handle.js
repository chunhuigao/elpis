/**
 * 运行异常时处理所有异常
 * @param {*} app
 */

module.exports = (app) => {
  return async (ctx, next) => {
    try {
      await next();
    } catch (error) {
      const { status, message, stack } = error;
      app.logger.error('error.handle error', JSON.stringify(error));
      app.logger.error('error.handle error-- status -- ', status);
      app.logger.error('error.handle error-- message -- ', message);
      app.logger.error('error.handle error-- stack -- ', stack);

      if (message && message.indexOf('template not found') !== -1) {
        // 模板不存在 页面重定向
        ctx.status = 301;
        ctx.redirect(app?.options?.homePage ?? '/');
        return;
      }

      const response = {
        status,
        code: 'ERROR',
        success: false,
        message: '运行异常',
        stack,
      };
      ctx.status = 200;
      ctx.body = response;
    }
  };
};
