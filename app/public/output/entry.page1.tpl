<!DOCTYPE html>
<html>
  <head>
    <title>{{ name }}</title>
    <link rel="stylesheet" href="/static/normalize.css" />
    <link rel="icon" type="image/x-icon" href="/static/logo.png" />
  </head>
  <body>
    <h1>Hello Koa page1</h1>
    <h1>Hello Koa page1</h1>
    <input type="text" id="name" value="{{ env }}" />
    <button id="submit" onclick="submitForm()">提交</button>
    <button id="submit" onclick="submitForm2()">获取</button>
  </body>
  <script src="https://unpkg.com/axios@1.6.7/dist/axios.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/js-md5@0.8.3/src/md5.min.js"></script>
  <script>
    try {
      window.env = '{{ env }}';
    } catch (error) {
      console.log(error);
    }
    const submitForm = () => {
      const signKey = '123456789key';
      const st = Date.now();

      axios
        .request({
          url: '/api/project/list?page=1&pageSize=10',
          method: 'get',
          data: { page: 1, pageSize: 10 },
          headers: {
            s_sign: md5(`${signKey}_${st}`),
            s_t: st,
          },
        })
        .then((res) => {
          console.log(res.data);
        });
    };
    const submitForm2 = () => {
      const signKey = '123456789key';
      const st = Date.now();
      axios
        .request({
          url: '/api/project/list',
          method: 'post',
          data: { a: 1, b: 2, c: 3 },
          headers: {
            'Content-Type': 'application/json',
            s_sign: md5(`${signKey}_${st}`),
            s_t: st,
          },
        })
        .then((res) => {
          console.log(res.data);
        });
    };
  </script>
</html>
