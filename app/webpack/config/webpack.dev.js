const merge = require('webpack-merge');
const baseConfig = require('./webpack.base.js');
const path = require('path');

const DEV_SERVICE_CONDIF = {
  HOST: 'localhost',
  PORT: 3001,
  HMR_PATH: '/__webpack_hmr',
  TIMEOUT: 10000,
};

/**
 * 开发阶段的entry
 *
 */


Object.keys(baseConfig.entry).forEach((key) => {
  // 第三方包不作为 hot module replacement
  if (key !== 'vendor') {
    baseConfig.entry(key) = [
      baseConfig.entry(key),
      `webpack-dev-server/client?http://${DEV_SERVICE_CONDIF.HOST}:${DEV_SERVICE_CONDIF.PORT}`,  
    ]
  }
});

/**
 * 开发环境配置文件
 */
const webpackConfig = merge.smart(baseConfig, {
  // 设置模式为开发环境
  mode: 'development',
  output: {
    filename: '[name]_[hash:8].bundle.js',
    path: path.resolve(process.cwd(), './app/public/dist/dev'), //存储路径
    publicPath: `http://${DEV_SERVICE_CONDIF.HOST}:${DEV_SERVICE_CONDIF.PORT}/public/dist/dev/`,
    globalObject: 'this',
  },

  plugins: [
    // 实现热模块替换
    // 开启多步热模块替换
    new webpack.HotModuleReplacementPlugin({
      multiStep: true,
    }),
  ],
});

module.exports = {
  webpackConfig,
  DEV_SERVICE_CONDIF,
};
