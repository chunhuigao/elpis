const express = require('express');
const path = require('path');
const webpack = require('webpack');
const devMiddleware = require('webpack-dev-middleware');
const hotMiddlewareReplacement = require('webpack-hot-middleware');

const app = express();

const {
  webpackDevConfig,
  DEV_SERVICE_CONDIF,
} = require('./config/webpack.dev.js');
const compiler = webpack(webpackDevConfig);

// 指定静态目录

app.use(express.static(path.join(__dirname, '../public/dist')));

// 引用devMiddleware中间件
app.use(
  devMiddleware(compiler, {
    // 落地文件
    writeToDisk: (filePath) => filePath.endsWith('.tpl'),
    // 资源路径
    publicPath: webpackDevConfig.output.publicPath,

    //  headers
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': '*GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers':
        'X-Requested-With, Content-Type, Authorization',
    },
    stats: {
      colors: true,
    },
  }),
);

// 引用hotMiddlewareReplacement中间件
app.use(
  hotMiddlewareReplacement(compiler, {
    path: `${DEV_SERVICE_CONDIF.PUBLIC_PATH}`,
    log: () => {},
  }),
);

console.info('初次构建。。。。。。。');

const port = DEV_SERVICE_CONDIF.PORT;

app.listen(port, () => {
  console.log(`Server is running on http://${DEV_SERVICE_CONDIF.HOST}:${port}`);
});
