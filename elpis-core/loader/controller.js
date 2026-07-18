/**
 *
 * @param {*} app Koa 实例
 *
 * 加载所有Controller, 可以通过app.controller访问
 *
 *  app/controller
 *    -- custom-module
 *      -- custom-controller.js
 */

const glob = require('glob');
const path = require('path');
const { sep } = path;
module.exports = (app) => {
  // 读取controller文件夹下的所有文件
  const controllerDir = path.resolve(app.businessDir, `.${sep}controller`);
  const fileList = glob.sync(
    path.resolve(controllerDir, `.${sep}**${sep}**.js`),
  );

  console.log('fileList', fileList);
  console.log(
    'controller,1',
    controllerDir,
    path.resolve(controllerDir, '.${sep}**${sep}**.js'),
  );
  // 遍历所有文件，加载到app.controller中
  const controller = {};
  fileList.forEach((file) => {
    // 提取文件名
    let fileName = path.resolve(file);
    fileName = fileName.substring(
      fileName.lastIndexOf(`controller${sep}`) + `controller${sep}`.length,
      fileName.lastIndexOf('.'),
    );
    // 将-统一修改为驼峰式
    fileName = fileName.replace(/-/g, (match) => match.toUpperCase());
    // 挂载到app.controller中
    const fileNames = fileName.split(sep);
    const tempController = controller;
    for (let i = 0; i < fileNames.length; i++) {
      // 当找到最后一个文件名
      if (i === fileNames.length - 1) {
        const ControllerMoude = require(path.resolve(file))(app);
        tempController[fileNames[i]] = new ControllerMoude();
      } else {
        if (!tempController[fileNames[i]]) {
          tempController[fileNames[i]] = {};
        }
        tempController = tempController[fileNames[i]];
      }
    }
  });
  console.log('controller,2', controller);
  app.controller = controller;
};
