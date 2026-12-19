const http = require('http');
const VERSION = process.env.APP_VERSION || 'dev';
http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain; charset=utf-8'});
  res.end(`Hello from lab-app! version=${VERSION}\n`);
}).listen(3000, () => console.log('listening on 3000'));
