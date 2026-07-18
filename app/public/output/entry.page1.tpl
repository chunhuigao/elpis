<!DOCTYPE html>
<html>
  <head>
    <title>{{ name }}</title>
    <link rel="stylesheet" href="/static/normalize.css" />
    <link rel="icon" type="image/x-icon" href="/static/logo.png" />
  </head>
  <body>
    <h1>Hello Koa page1</h1>
    <input type="text" id="name" value="{{ env }}" />
    <button id="submit" onclick="submitForm()">提交</button>
    <button id="submit" onclick="submitForm2()">获取</button>
  </body>
  <script src="https://unpkg.com/axios@1.6.7/dist/axios.min.js"></script>
  <script>
    try {
      window.env = '{{ env }}';
    } catch (error) {
      console.log(error);
    }
    const submitForm = () => {
      axios
        .get('/api/project/list', {
          name: document.getElementById('name').value,
        })
        .then((res) => {
          console.log(res.data);
        });
    };
    const submitForm2 = () => {
      axios
        .request({
          url: '/api/project/list',
          method: 'post',
          data: { a: 1, b: 2, c: 3 },
        })
        .then((res) => {
          console.log(res.data);
        });
    };
  </script>
</html>
