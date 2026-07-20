const webpack = require('webpack');
const webpackProdConfig = require('./config/webpack.prod.js');

console.log('\nwebpack build start');

webpack(webpackProdConfig, (err, stats) => {
  if (err) {
    console.error(err);
    return;
  }
  process.stdout.write(
    `\n ${stats.toString({
      colors: true, // 输出彩色信息
      modules: false, // 不输出模块信息
      children: false, // 不输出子进程信息
      chunks: false, // 不输出块信息
      chunkModules: true, // 输出块模块信息
    })}\n`,
  );
});
