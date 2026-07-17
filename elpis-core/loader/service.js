/**
 *
 * @param {*} app Koa 实例
 *
 * 加载所有service, 可以通过app.service访问
 *
 *  app/service
 *    -- custom-module
 *      -- custom-service.js
 */

const glob = require('glob');
const path = require('path');
const { sep } = path;
module.exports = (app) => {
  // 读取service文件夹下的所有文件
  const serviceDir = path.resolve(app.businessDir, `.${sep}service`);
  const fileList = glob.sync(path.resolve(serviceDir, '.${sep}**${sep}**.js'));

  // 遍历所有文件，加载到app.service中
  const service = {};
  fileList.forEach((file) => {
    // 提取文件名
    let fileName = path.resolve(file);
    fileName = fileName.substring(
      fileName.lastIndexOf(`service${sep}`) + `service${sep}`.length,
      fileName.lastIndexOf('.'),
    );
    // 将-统一修改为驼峰式
    fileName = fileName.replace(/-/g, (match) => match.toUpperCase());
    // 挂载到app.service中
    const fileNames = fileName.split(sep);
    const tempService = service;
    for (let i = 0; i < fileNames.length; i++) {
      // 当找到最后一个文件名
      if (i === fileNames.length - 1) {
        const ServiceMoude = require(path.resolve(file))(app);
        tempService[fileNames[i]] = new ServiceMoude();
      } else {
        if (!tempService[fileNames[i]]) {
          tempService[fileNames[i]] = {};
        }
        tempService = tempService[fileNames[i]];
      }
    }
  });

  app.service = service;
};
