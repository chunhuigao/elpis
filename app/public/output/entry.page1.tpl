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
  </body>
  <script>
    try {
      window.env = '{{ env }}';
    } catch (error) {
      console.log(error);
    }
  </script>
</html>
