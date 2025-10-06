const express = require('express');
const routerUser = express.Router();
const userData = require('../user.json');

routerUser.get('/profile', (req, res) => {
  res.json(userData);
});

routerUser.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username !== userData.username) {
    return res.json({
      status: false,
      message: 'User Name is invalid'
    });
  }

  if (password !== userData.password) {
    return res.json({
      status: false,
      message: 'Password is invalid'
    });
  }

  return res.json({
    status: true,
    message: 'User Is valid'
  });
});

routerUser.get('/logout/:username', (req, res) => {
  const username = req.params.username;
  res.send(`<b>${username} successfully logged out.</b>`);
});

module.exports = routerUser;