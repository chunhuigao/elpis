/**
 * 加载中间件
 * @param {*} app Koa实例
 * 加载所有middleware,可以通过app.middleware.${目录}.${文件名}访问
 *
 * 例如：
 * app/middleware
 *   -- custom-module
 *     -- custom-middleware.js
 *
 * 可以通过app.middleware.customModule.customMiddleware访问
 */

const glob = require('glob');
const path = require('path');
const { sep } = path;

module.exports = (app) => {
  // 读取middleware目录下的所有文件

  const middlewareDir = path.resolve(app.businessDir, `.${sep}middleware`);

  const fileList = glob.sync(
    path.resolve(middlewareDir, '.${sep}**${sep}**.js'),
  );

  // 遍历所有文件，加载到app.middleware中
  const middlewares = {};
  (fileList || []).forEach((file) => {
    // 提取文件名
    let fileName = path.resolve(file);

    // 截取路径
    fileName = fileName.substring(
      fileName.lastIndexOf(`middleware${sep}`) + `middleware${sep}`.length,
      fileName.lastIndexOf('.'),
    );

    // 将-统一修改为驼峰式
    fileName = fileName.replace(/[_-][a-z]/gi, (match) =>
      match.substring(1).toUpperCase(),
    );

    // 挂载到app.middleware中
    const fileNames = fileName.split(sep);
    const tempMiddleware = middlewares;
    for (let i = 0; i < fileNames.length; i++) {
      // 当找到最后一个文件名
      if (i === fileNames.length - 1) {
        tempMiddleware[fileNames[i]] = require(path.resolve(file))(app);
      } else {
        if (!tempMiddleware[fileNames[i]]) {
          tempMiddleware[fileNames[i]] = {};
        }
        tempMiddleware = tempMiddleware[fileNames[i]];
      }
    }
  });

  app.middlewares = middlewares;
};
