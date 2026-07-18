/**
 * api签名验证中间件
 * @param {*} app
 * @returns
 */
const md5 = require('md5');
module.exports = (app) => {
  return async (ctx, next) => {
    // 只对API接口做验证
    if (ctx.path.indexOf('/api') < 0) {
      return await next();
    }
    const { path, method } = ctx;
    const { headers } = ctx.request;
    const { s_sign: sign, s_t: st } = headers;

    const signKey = '123456789key';

    const signetrue = md5(`${signKey}_${st}`);

    app.logger.info(
      `[${path} ${method}] sign: ${sign}, signetrue: ${signetrue}`,
    );
    console.log(sign, st, signetrue, Date.now() - Number(st));
    if (
      !sign ||
      !st ||
      signetrue !== sign.toLowerCase() ||
      Date.now() - Number(st) > 1000 * 600
    ) {
      ctx.status = 200;
      ctx.body = {
        success: false,
        code: 405,
        msg: '签名或时间戳不合法',
      };
      return;
      // 缺少签名或时间戳，不合法
    }

    await next();
  };
};
