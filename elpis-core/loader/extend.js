/**
 *
 * @param {*} app Koa 实例
 *
 * 加载所有Extend, 可以通过app.extend.${目录}.${文件名}访问
 * 没有多级目录的概念
 *  app/extend
 *    -- custom-extend.js
 *
 * 可以通过app.extend.customExtend访问
 * */

const glob = require('glob');
const path = require('path');
const { sep } = path;
module.exports = (app) => {
  // 读取extend文件夹下的所有文件
  const extendDir = path.resolve(app.businessDir, `.${sep}extend`);
  const fileList = glob.sync(path.resolve(extendDir, '.${sep}**${sep}**.js'));

  // 遍历所有文件，加载到app.extend中
  const extend = {};
  fileList.forEach((file) => {
    // 提取文件名
    let fileName = path.resolve(file);
    fileName = fileName.substring(
      fileName.lastIndexOf(`extend${sep}`) + `extend${sep}`.length,
      fileName.lastIndexOf('.'),
    );
    // 将-统一修改为驼峰式
    fileName = fileName.replace(/-/g, (match) => match.toUpperCase());

    // 过滤 app 已经存在的 key
    for (const k in app) {
      if (k === fileName) {
        console.warn(`Extend ${fileName} 已存在`);
        return;
      }
    }
    extend[fileName] = require(path.resolve(file))(app);
  });

  app.extend = extend;
};
