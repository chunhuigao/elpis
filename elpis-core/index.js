const Koa = require('koa');

const path = require('path');
// 主要是解决不同环境中路径分隔符不同的问题
const { sep } = path;

const env = require('./env');

module.exports = {
  start(options = {}) {
    const app = new Koa();
    app.options = options;

    // 基础路径
    app.baseDir = process.cwd();

    // 业务路径
    app.businessDir = path.resolve(app.baseDir, `.${sep}app`);

    // 环境
    app.env = env(app);

    const ip = process.env.IP || '0.0.0.0';
    const port = process.env.port || 3001;
    app.listen(port, ip, () => {
      console.log(`Server is running on http://${ip}:${port}`);
    });
  },
};
