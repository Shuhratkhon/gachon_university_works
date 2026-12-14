// Week 14 lab - my first Node.js server
// only the built-in http module, no Express.
//   GET /            -> a welcome message
//   GET /time        -> the current time (also in Seoul time)
//   GET /data        -> data.json, read with fs (the bonus)
//   GET /hello?name= -> greets you by name (my extra route)
//   anything else    -> 404
// the port comes from .env through dotenv.

require('dotenv').config();

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

function sendJson(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body, null, 2));
}

const server = http.createServer((req, res) => {
  // req.url is only the path and query, so I give URL a base to parse it
  const url = new URL(req.url, `http://${req.headers.host}`);
  console.log(new Date().toLocaleTimeString(), req.method, url.pathname + url.search);

  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Only GET requests are allowed here.' });
  }

  if (url.pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end("Welcome to Shuhratkhon's Node.js server! Try /time, /data or /hello?name=YourName");
  }

  if (url.pathname === '/time') {
    const now = new Date();
    return sendJson(res, 200, {
      iso: now.toISOString(),
      seoul: now.toLocaleString('en-GB', { timeZone: 'Asia/Seoul' }),
      unix: Math.floor(now.getTime() / 1000),
    });
  }

  if (url.pathname === '/data') {
    // readFile (not readFileSync) so the server keeps answering other people while it reads
    return fs.readFile(path.join(__dirname, 'data.json'), 'utf8', (err, text) => {
      if (err) return sendJson(res, 500, { error: 'Could not read data.json' });
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(text);
    });
  }

  if (url.pathname === '/hello') {
    const name = (url.searchParams.get('name') || '').trim();
    if (!name) return sendJson(res, 400, { error: 'Add your name, like /hello?name=Shuhratkhon' });
    return sendJson(res, 200, { message: `Hello, ${name}! 👋` });
  }

  sendJson(res, 404, { error: 'Not found', path: url.pathname });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
