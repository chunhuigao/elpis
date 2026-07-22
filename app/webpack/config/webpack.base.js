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

  // 输出配置,开发和测试环境输出地址不一致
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
      '@common': path.resolve(process.cwd(), './app/pages/common'),
      '@store': path.resolve(process.cwd(), './app/pages/store'),
      '@router': path.resolve(process.cwd(), './app/pages/router'),
      '@assets': path.resolve(process.cwd(), './app/pages/assets'),
    },
  },

  // 插件配置
  plugins: [
    // 处理Vue组件的插件

    new webpack.ProgressPlugin(),
    new VueLoaderPlugin(),
    new webpack.ProvidePlugin({ Vue: 'vue', axios: 'axios' }),
    new webpack.DefinePlugin({
      __VUE_OPTIONS_API__: 'true',
      __VUE_PROD_DEVTOOLS__: 'false',
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
    }),

    ...htmlWebpackPluginPlugins,
  ],

  // 打包输出优化，压缩、代码分割、模块合并等
  optimization: {
    /**
     * 代码分割策略
     * 1、vendor:第三方组件库
     * 2、common：组建公共部分
     * 3、entry:入口文件部分
     */

    splitChunks: {
      chunks: 'all', // 同步异步进行分割
      maxAsyncRequests: 5, // 最大异步请求数量
      maxInitialRequests: 10, // 最大初始请求数量
      cacheGroups: {
        vendor: {
          //定义哪些是 第三方组件库
          test: /[\\/]node_modules[\\/]/,
          name: 'vendor', // 模块名称
          priority: 20, // 优先级,数字越大,优先级越高,先分割第三方组件库
          enforce: true, // 强制优先分割第三方组件库
          reuseExistingChunk: true, // 重用已存在的代码块
        },
        common: {
          //定义哪些是 组件公共部分
          name: 'common', // 模块名称
          minChunks: 2, // 最小公共次数,默认是1
          minSize: 1, // 最小公共大小,默认是0,单位是字节
          priority: 10, // 优先级,数字越大,优先级越高,先分割公共部分
          reuseExistingChunk: true, // 重用已存在的代码块
        },
      },
    },
  },
};
