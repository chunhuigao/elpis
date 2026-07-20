const merge = require('webpack-merge');
const baseConfig = require('./webpack.base.js');

/**
 * 生产环境配置文件
 */
const webpackConfig = merge(baseConfig, {
  mode: 'development',
  output: {},
});

module.exports = webpackConfig;
