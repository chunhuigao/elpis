const webpack = require('webpack');
const webpackBase = require('./config/webpack.base.js');

console.log('\nwebpack build start');

webpack(webpackBase, (err, stats) => {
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
