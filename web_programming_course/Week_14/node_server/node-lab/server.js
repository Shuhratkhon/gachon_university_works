// Week 14 lab - my first Node.js server
// only the built-in http module, no Express.
//   GET  /            -> a welcome message
//   GET  /time        -> the current time (also in Seoul time)
//   GET  /data        -> data.json, read with fs (the bonus)
//   GET  /hello?name= -> greets you by name (my extra route)
//   GET  /grades      -> grade calculator: reads students.json, writes grades.json, prints the table
//   POST /grades      -> same calculator on students you send (my course page uses this)
//   anything else     -> 404
// the port comes from .env through dotenv (Render sets PORT itself).

require('dotenv').config();

const http = require('http');
const fs = require('fs');
const path = require('path');
// the same grading rules the command line version (grade-cli/grades.js) uses
const { gradeStudents, makeTable } = require('../grade-cli/grading');

const PORT = process.env.PORT || 3000;
const GRADE_DIR = path.join(__dirname, '..', 'grade-cli');
// only my own course pages may call the server from a browser
const ALLOWED = ['https://shuhratkhon.github.io', 'http://localhost:8765'];

function corsHeaders(req) {
  const origin = req.headers.origin;
  if (!ALLOWED.includes(origin)) return {};
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}

function sendJson(req, res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...corsHeaders(req) });
  res.end(JSON.stringify(body, null, 2));
}

function sendText(req, res, status, text) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', ...corsHeaders(req) });
  res.end(text);
}

// GET /grades - the CLI task, but answered over http
function gradesFromFile(req, res) {
  fs.readFile(path.join(GRADE_DIR, 'students.json'), 'utf8', (err, text) => {
    if (err) return sendText(req, res, 500, 'Error: could not read students.json');
    try {
      const results = gradeStudents(JSON.parse(text));
      fs.writeFile(path.join(GRADE_DIR, 'grades.json'), JSON.stringify(results, null, 2), (werr) => {
        if (werr) console.log('could not write grades.json:', werr.message);
        sendText(req, res, 200, makeTable(results) + `\n\nSaved ${results.length} results to grades.json`);
      });
    } catch (e) {
      sendText(req, res, 400, 'Error: ' + e.message);
    }
  });
}

// POST /grades - grades whatever students the page sends
function gradesFromBody(req, res) {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk;
    if (body.length > 20000) req.destroy(); // nobody's class is this big
  });
  req.on('end', () => {
    let students;
    try {
      students = JSON.parse(body);
    } catch {
      return sendJson(req, res, 400, { error: 'This is not valid JSON.' });
    }
    try {
      const results = gradeStudents(students);
      sendJson(req, res, 200, { results, table: makeTable(results) });
    } catch (e) {
      sendJson(req, res, 400, { error: e.message });
    }
  });
}

const server = http.createServer((req, res) => {
  // req.url is only the path and query, so I give URL a base to parse it
  const url = new URL(req.url, `http://${req.headers.host}`);
  console.log(new Date().toLocaleTimeString(), req.method, url.pathname + url.search);

  if (req.method === 'OPTIONS') return sendJson(req, res, 204, {}); // browser asks before POST
  if (url.pathname === '/grades' && req.method === 'POST') return gradesFromBody(req, res);

  if (req.method !== 'GET') {
    return sendJson(req, res, 405, { error: 'Only GET requests are allowed here.' });
  }

  if (url.pathname === '/') {
    return sendText(req, res, 200, "Welcome to Shuhratkhon's Node.js server! Try /time, /data, /hello?name=YourName or /grades");
  }

  if (url.pathname === '/time') {
    const now = new Date();
    return sendJson(req, res, 200, {
      iso: now.toISOString(),
      seoul: now.toLocaleString('en-GB', { timeZone: 'Asia/Seoul' }),
      unix: Math.floor(now.getTime() / 1000),
    });
  }

  if (url.pathname === '/data') {
    // readFile (not readFileSync) so the server keeps answering other people while it reads
    return fs.readFile(path.join(__dirname, 'data.json'), 'utf8', (err, text) => {
      if (err) return sendJson(req, res, 500, { error: 'Could not read data.json' });
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', ...corsHeaders(req) });
      res.end(text);
    });
  }

  if (url.pathname === '/hello') {
    const name = (url.searchParams.get('name') || '').trim();
    if (!name) return sendJson(req, res, 400, { error: 'Add your name, like /hello?name=Shuhratkhon' });
    return sendJson(req, res, 200, { message: `Hello, ${name}! 👋` });
  }

  if (url.pathname === '/grades') return gradesFromFile(req, res);

  sendJson(req, res, 404, { error: 'Not found', path: url.pathname });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
