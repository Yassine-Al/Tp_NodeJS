const fs = require('fs');
const path = require('path');
const POSTS_FILE = path.join(__dirname, 'posts.json');

function getAllPosts(callback) {
  fs.readFile(POSTS_FILE, 'utf8', (err, data) => {
    if (err) return callback(err);
    let posts;
    try {
      posts = JSON.parse(data);
      if (!Array.isArray(posts)) throw new Error('Format incorrect');
    } catch (parseError) {
      return callback(parseError);
    }
    callback(null, posts);
  });
}

function getPost(id, callback) {
  getAllPosts((err, posts) => {
    if (err) return callback(err);
    callback(null, posts.find(post => post.id === id));
  });
}

function savePosts(posts, callback) {
  fs.writeFile(POSTS_FILE, JSON.stringify(posts, null, 2), callback);
}

function insertPost(newPost, callback) {
  getAllPosts((err, posts) => {
    if (err) return callback(err);
    const id = Math.max(0, ...posts.map(post => post.id)) + 1;
    const post = { ...newPost, id };
    posts.push(post);
    savePosts(posts, err => callback(err, post));
  });
}

function updatePost(id, updatedPost, callback) {
  getAllPosts((err, posts) => {
    if (err) return callback(err);
    const index = posts.findIndex(post => post.id === id);
    if (index === -1) return callback(null, null);
    posts[index] = { ...updatedPost, id };
    savePosts(posts, err => callback(err, posts[index]));
  });
}

function deletePost(id, callback) {
  getAllPosts((err, posts) => {
    if (err) return callback(err);
    const index = posts.findIndex(post => post.id === id);
    if (index === -1) return callback(null, null);
    const removed = posts.splice(index, 1);
    savePosts(posts, err => callback(err, removed[0]));
  });
}

module.exports = { getAllPosts, getPost, insertPost, updatePost, deletePost };
