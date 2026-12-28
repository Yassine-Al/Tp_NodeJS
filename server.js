const http = require('http');
const fs = require('fs');
const path = require('path');
const postManager = require('./postManager');
const PORT = 3000;

function parseJsonBody(request, callback) {
  let body = '';
  request.setEncoding('utf8');
  request.on('data', chunk => body += chunk);
  request.on('end', () => {
    let data;
    try {
      data = JSON.parse(body);
    } catch (err) {
      return callback(err);
    }
    callback(null, data);
  });
}

const server = http.createServer((request, response) => {
  const pathname = new URL(request.url, 'http://localhost:3000').pathname;
  const method = request.method;
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  function send(status, data) {
    response.writeHead(status, {'Content-Type': 'application/json; charset=utf-8'});
    response.end(JSON.stringify(data));
  }

  function result(err, post) {
    if (err) return send(500, {error: 'Erreur serveur'});
    if (!post) return send(404, {error: 'Post introuvable'});
    send(method === 'POST' ? 201 : 200, post);
  }

  if (method === 'OPTIONS') {
    response.writeHead(204);
    return response.end();
  }
  if (method === 'GET' && pathname === '/') {
    return fs.readFile(path.join(__dirname, 'client', 'index.html'), (err, html) => {
      if (err) return send(500, {error: 'Interface indisponible'});
      response.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
      response.end(html);
    });
  }

  const list = pathname === '/api/posts';
  const match = pathname.match(/^\/api\/posts\/(\d+)$/);
  const id = match && Number(match[1]);

  if (list && method === 'GET') return postManager.getAllPosts(result);
  if (match && method === 'GET') return postManager.getPost(id, result);
  if (match && method === 'DELETE') return postManager.deletePost(id, result);

  if ((list && method === 'POST') || (match && method === 'PUT')) {
    return parseJsonBody(request, (err, data) => {
      if (err || !data) return send(400, {error: 'JSON invalide'});
      const {userId, title, body} = data;
      if (!Number.isInteger(userId) || userId < 1 ||
          typeof title !== 'string' || !title.trim() ||
          typeof body !== 'string' || !body.trim()) {
        return send(400, {error: 'Vérifiez le numéro utilisateur, le titre et le contenu.'});
      }
      const post = {userId, title: title.trim(), body: body.trim()};
      if (method === 'POST') postManager.insertPost(post, result);
      else postManager.updatePost(id, post, result);
    });
  }
  send(404, {error: 'Route non trouvée'});
});

server.listen(PORT, () => console.log('Serveur démarré sur http://localhost:' + PORT));
