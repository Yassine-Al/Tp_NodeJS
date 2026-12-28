const https = require('https');
const fs = require('fs');
const path = require('path');
const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function erreur(err) {
  console.error(err.message);
  process.exitCode = 1;
}

function fetchPosts() {
  https.get(API_URL, res => {
    if (res.statusCode !== 200) {
      res.resume();
      return erreur(new Error('Erreur HTTP ' + res.statusCode));
    }
    let data = '';
    res.setEncoding('utf8');
    res.on('error', erreur);
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      try {
        const posts = JSON.parse(data);
        if (!Array.isArray(posts) || !posts.length) throw new Error('Liste invalide');
        savePosts(posts);
      } catch (err) {
        erreur(err);
      }
    });
  }).on('error', erreur);
}

function savePosts(posts) {
  fs.writeFile(path.join(__dirname, 'posts.json'), JSON.stringify(posts, null, 2), err => {
    if (err) return erreur(err);
    console.log(posts.length + ' posts enregistrés');
  });
}

fetchPosts();
