import md5 from 'md5';
import { ElMessage } from 'element-plus';
/**
 * 前端封装请求
 *
 */

const curl = ({
  url, // 请求地址
  method = 'post', // 请求方法
  headers = {}, // 请求头
  query = {}, // 查询参数
  data = {}, // 请求体
  responseType = 'json', // 响应类型
  timeout = 30000, // 请求超时时间
  errorMessage = '请求失败', // 请求失败提示信息
}) => {
  //签名处理
  const sk = '123456789key';
  const st = Date.now();

  // 请求参数构造
  const axiosParams = {
    url,
    method,
    params: query,
    data,
    responseType,
    timeout,
    headers: {
      ...headers,
      s_sign: md5(`${sk}_${st}`),
      s_t: st,
    },
  };
  return axios
    .request(axiosParams)
    .then((response) => {
      const res = response.data || {};
      const { success, code, message } = res;
      if (!success) {
        // 442 业务异常
        if (code === 442) {
          ElMessage.error('请求参数异常');
        } else if (code === 405) {
          ElMessage.error('请求不合法');
        } else if (code === 5000) {
          ElMessage.error(message);
        } else {
          ElMessage.error(errorMessage);
        }
        return Promise.resolve({
          success,
          code,
          message,
        });
      }
      const { data, meteData } = res;
      return Promise.resolve({ success, code, data, meteData });
    })
    .catch((error) => {
      const { message } = error;
      if (message.match(/timeout/)) {
        return Promise.resolve({
          success: false,
          code: 504,
          message: errorMessage,
        });
      }
      return Promise.resolve(errorMessage);
    });
};

module.exports = curl;
