const path = require('path');
const webpack = require('webpack');
const { VueLoaderPlugin } = require('vue-loader');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const glob = require('glob');

// 获取app/pages目录下的entry.xxx.js文件
const entryList = path.resolve(process.cwd(), './app/pages/**/entry.*.js');
const entryFiles = glob.sync(entryList);
const pageEntry = {};
const htmlWebpackPluginPlugins = [];
entryFiles.forEach((file) => {
  const fileName = path.basename(file, '.js');
  // 构造entry
  pageEntry[fileName] = file;
  htmlWebpackPluginPlugins.push(
    // 构造html-webpack-plugin插件
    new HtmlWebpackPlugin({
      // 最终模版
      filename: path.resolve(
        process.cwd(),
        './app/public/dist/',
        `${fileName}.tpl`,
      ),
      // 模版文件
      template: path.resolve(process.cwd(), './app/view/entry.tpl'),
      // 要注入的代码块
      chunks: [fileName],
    }),
  );
});

// webpack基础配置
module.exports = {
  // 开发模式
  mode: 'development',

  // 入口文件
  entry: pageEntry,

  // 模块配置
  module: {
    rules: [
      {
        test: /\.vue$/,
        use: {
          loader: 'vue-loader',
        },
      },
      {
        test: /\.less$/,
        use: ['style-loader', 'css-loader', 'less-loader'],
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.js$/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              [
                '@babel/preset-env',
                {
                  modules: 'commonjs',
                },
              ],
            ],
          },
        },
        include: [path.resolve(process.cwd(), './app/pages')],
      },
      {
        test: /\.(png|jpg|jpeg|gif)$/,
        use: [
          {
            loader: 'url-loader',
            options: {
              limit: 8192,
              esModule: true,
            },
          },
        ],
      },
      {
        test: /\.(svg|ttf|eot|woff|woff2)(\?.*)?/,
        use: ['file-loader'],
      },
    ],
  },

  // 输出配置
  output: {
    filename: 'js/[name].[chunkhash:8].bundle.js',
    path: path.join(process.cwd(), './app/public/dist/prod'),
    publicPath: '/dist/prod',
    crossOriginLoading: 'anonymous',
  },

  // 解析配置
  // 比如：import {xx} from 'xxx.js';
  // 可以直接写为：import {xxx} from 'xxx';
  resolve: {
    extensions: ['.js', '.vue', '.less', '.css'],
    alias: {
      '@pages': path.resolve(process.cwd(), './app/pages'),
    },
  },

  // 插件配置
  plugins: [
    // 处理Vue组件的插件

    new webpack.ProgressPlugin(),
    new VueLoaderPlugin(),
    new webpack.ProvidePlugin({ Vue: 'vue' }),
    new webpack.DefinePlugin({
      __VUE_OPTIONS_API__: 'true',
      __VUE_PROD_DEVTOOLS__: 'false',
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
    }),

    ...htmlWebpackPluginPlugins,
  ],

  // 打包输出优化，压缩、代码分割、模块合并等
  optimization: {},
};
