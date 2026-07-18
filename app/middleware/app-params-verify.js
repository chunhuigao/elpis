const Ajv = require('ajv');
const ajv = new Ajv();
module.exports = (app) => {
  const $schema = 'http://json-schema.org/draft/07/schema#';
  return async (ctx, next) => {
    if (ctx.path.indexOf('/api') < 0) {
      return await next();
    }

    // 获取请求参数
    const { query, body, headers } = ctx.request;
    const { path, params, method } = ctx;

    app.logger.info(`[${method}] ${path}`, path, JSON.stringify(params), query);
    app.logger.info(`[${method}] ${path}`, path, body);
    app.logger.info(
      `[${method}] ${path}`,
      path,
      JSON.stringify(headers),
      headers,
    );
    console.log('headers,1', app.routerSchemas);
    console.log('headers,1,path', path);
    const routerSchema = app.routerSchema[path]?.[method?.toLowerCase()];
    // 没有路由参数校验，直接放行
    if (!routerSchema) {
      return await next();
    }

    let valid = true;

    let validdate = null;
    console.log('headers,2', headers);
    // 校验 headers
    if (valid && headers && routerSchema.headers) {
      routerSchema.headers.$schema = $schema;
      validdate = ajv.compile(routerSchema.headers);
      valid = validdate(headers);
    }

    // 校验body
    if (valid && body && routerSchema.body) {
      routerSchema.body.$schema = $schema;
      validdate = ajv.compile(routerSchema.body);
      valid = validdate(body);
    }

    // 校验 params
    if (valid && params && routerSchema.params) {
      routerSchema.params.$schema = $schema;
      validdate = ajv.compile(routerSchema.params);
      valid = validdate(params);
    }

    // 校验失败
    if (!valid) {
      console.log('validdate.errorsText', validdate);
      ctx.status = 200;
      ctx.body = {
        code: 400,
        success: false,
        message: `参数校验失败，`,
      };
      return;
    }

    // ajv 校验器
    await next();
  };
};
