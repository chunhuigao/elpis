const merge = require('webpack-merge');
const baseConfig = require('./webpack.base.js');
const path = require('path');
const HappyPack = require('happypack');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const HtmlWebpackInjectAssetsPlugin = require('html-webpack-inject-attributes-plugin');
const CleanWebpackPlugin = require('clean-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const os = require('os');
// 多线程打包
const happyPackConfig = {
  debug: true,
  threadPool: HappyPack.ThreadPool({ size: os.cpus().length }),
};

/**
 * 生产环境配置文件
 */
const webpackConfig = merge.smart(baseConfig, {
  mode: 'production',
  output: {
    filename: 'js/[name]_[chunkhash:8].bundle.js',
    clean: true,
    path: path.join(process.cwd(), './app/public/dist/prod'),
    publicPath: '/dist/prod',
    crossOriginLoading: 'anonymous',
  },
  module: {
    rules: [
      {
        test: /\.css$/,
        use: [MiniCssExtractPlugin.loader, 'happypack/loader?id=css'],
      },
      {
        test: /\.less$/,
        use: [MiniCssExtractPlugin.loader, 'happypack/loader?id=less'],
      },
      {
        test: /\.js$/,
        include: path.resolve(process.cwd(), './app/pages'),
        use: ['happypack/loader?id=js'],
      },
    ],
  },
  // webpack不会有大量信息
  performance: {
    hints: false,
  },

  plugins: [
    // 每次打包前清空dist目录
    new CleanWebpackPlugin(['public/dist'], {
      root: path.join(process.cwd(), './app/'),
      exclude: [],
      verbose: true,
      dry: false,
    }),

    // 提取css文件
    new MiniCssExtractPlugin({
      chunkFilename: 'css/[name]_[contenthash:8].bundle.css',
    }),
    // 压缩css文件
    new CssMinimizerPlugin(),

    // 多进程打包js
    new HappyPack({
      ...happyPackConfig,
      id: 'js',
      loaders: [
        `babel-loader?presets=${JSON.stringify({
          presets: ['@babel/preset-env'],
          plugins: ['@babel/plugin-transform-runtime'],
        })}`,
      ],
    }),

    // 多线程打包css
    new HappyPack({
      ...happyPackConfig,
      id: 'css',
      loaders: [
        {
          path: 'css-loader',
          options: {
            importLoaders: 1,
          },
        },
      ],
    }),
    // 浏览器不发送用户凭证信息
    new HtmlWebpackInjectAssetsPlugin({
      crossOriginLoading: 'anonymous',
    }),
  ],

  optimization: {
    minimize: true,
  },
});

module.exports = webpackConfig;
