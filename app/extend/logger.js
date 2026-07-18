/**
 * 日志模块
 * 外部通过app.logger获取日志实例
 * 通过app.logger.info()等方法记录日志
 * @param {object} app Koa实例
 * @returns {object} 日志实例
 */
const log4js = require('log4js');

module.exports = (app) => {
  let logger;

  if (app.env.isLocal()) {
    // 本地控制台输出即可
    logger = console;
  } else {
    // 落到磁盘
    logger = log4js.configure({
      appenders: {
        console: { type: 'console' },
        dateFile: {
          type: 'dateFile',
          filename: './logs/application.log',
          pattern: 'yyyy-MM-dd',
        },
      },

      categories: {
        default: {
          appenders: ['console', 'dateFile'],
          level: 'trace',
        },
      },
    });

    logger = logger.getLogger();
  }

  return logger;
};
