const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '.env') });

const port = Number(process.env.PORT || 3000);
const dataPath = path.join(__dirname, 'data.json');

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(`Invalid PORT value: ${process.env.PORT}`);
}

function sendText(response, statusCode, text) {
  response.writeHead(statusCode, { 'Content-Type': 'text/plain; charset=utf-8' });
  response.end(text);
}

function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(data, null, 2));
}

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host || 'localhost'}`);

  // CORS for the local live-demo page
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (request.method === 'OPTIONS') {
    response.writeHead(204);
    response.end();
    return;
  }

  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    sendText(response, 405, 'Method Not Allowed');
    return;
  }

  if (requestUrl.pathname === '/') {
    sendText(response, 200, 'Welcome');
    return;
  }

  if (requestUrl.pathname === '/time') {
    sendJson(response, 200, { time: new Date().toISOString() });
    return;
  }

  if (requestUrl.pathname === '/data') {
    try {
      const contents = await fs.readFile(dataPath, 'utf8');
      sendJson(response, 200, JSON.parse(contents));
    } catch (error) {
      console.error(`Could not read ${dataPath}:`, error);
      sendJson(response, 500, { error: 'Could not load server data.' });
    }
    return;
  }

  sendJson(response, 404, { error: `Route not found: ${requestUrl.pathname}` });
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

server.on('error', (error) => {
  console.error('Server failed to start:', error);
  process.exitCode = 1;
});
