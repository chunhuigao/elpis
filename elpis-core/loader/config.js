/**
 * 配置加载器
 * @param {*} app Koa实例
 *
 * 配置区分开发、测试、生产环境
 * 根据env读取不同环境配置
 * 通过env.config覆盖default.config,加载到app.config中
 * 目录下对应的config配置
 * 例如：
 * app/config
 *   -- config.default 默认配置
 *   -- config.local 开发环境配置
 *   -- config.beta 测试环境配置
 *   -- config.prod 生产环境配置
 */

const path = require('path');
const { sep } = path;
module.exports = (app) => {
  // 找到config这个目录
  const configDir = path.resolve(app.baseDir, `.${sep}config`);
  // 获取env.config
  let defaultConfig = {};
  try {
    defaultConfig = require(
      path.resolve(configDir, `.${sep}config.default.js`),
    );
  } catch (error) {
    console.log('default config not found:', error);
  }
  console.log('configDir', defaultConfig);

  let envConfig = {};
  try {
    if (app.env.isLocal()) {
      envConfig = require(path.resolve(configDir, `.${sep}config.local.js`));
    } else if (app.env.isBeta()) {
      envConfig = require(path.resolve(configDir, `.${sep}config.beta.js`));
    } else if (app.env.isProd()) {
      envConfig = require(path.resolve(configDir, `.${sep}config.prod.js`));
    }
  } catch (error) {
    console.log(`env config not found`, error);
  }
  // 覆盖并加载 config 配置
  app.config = Object.assign({}, defaultConfig, envConfig);
};
