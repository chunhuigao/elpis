/**
 *
 * @param {*} app  Koa实例
 *
 * 功能：
 * 通过json-scheme & ajv 利用这两个工具对规则进行约束
 * 定义传输信息的格式
 *
 * 文件存放方式
 * app/router-scheme
 *   -- custom-module
 *     -- custom-routercheme.js
 *
 * 输出
 * app.routerSchemas = {
 *  ${api1} : ${jsonScheme},
 *  ${api2} : ${jsonScheme},
 *  ${api3} : ${jsonScheme},
 * }
 */

const path = require('path');
const glob = require('glob');
const sep = path.sep;
module.exports = (app) => {
  // 读取router-scheme文件夹下的所有文件

  const routerSchemasDir = path.resolve(
    app.businessDir,
    `.${sep}router-scheme`,
  );

  const fileList = glob.sync(
    path.resolve(routerSchemasDir, `.${sep}**${sep}**.js`),
  );

  // 注册所有文件中的routerSchemas，使得可以使用app.routerSchemas访问
  let routerSchemas = {};
  fileList.forEach((file) => {
    routerSchemas = { ...routerSchemas, ...require(path.resolve(file)) };
  });
  console.log('routerSchemas,22', routerSchemas);
  app.routerSchemass = routerSchemas;
};
