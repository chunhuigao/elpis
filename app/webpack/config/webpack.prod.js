const merge = require('webpack-merge');
const baseConfig = require('./webpack.base.js');
const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const CleanWebpackPlugin = require('clean-webpack-plugin');

const prodRules = {
  '/\\.css$/': {
    test: /\.css$/,
    use: [
      MiniCssExtractPlugin.loader,
      {
        loader: 'css-loader',
        options: {
          importLoaders: 1,
        },
      },
    ],
  },
  '/\\.less$/': {
    test: /\.less$/,
    use: [
      MiniCssExtractPlugin.loader,
      'css-loader',
      'less-loader',
    ],
  },
  '/\\.js$/': {
    test: /\.js$/,
    include: path.resolve(process.cwd(), './app/pages'),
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
  },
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

  ],

  optimization: {
    minimize: true,
  },
});

webpackConfig.module.rules = baseConfig.module.rules.map((rule) => {
  const test = rule.test && rule.test.toString();
  return prodRules[test] || rule;
});

module.exports = webpackConfig;
