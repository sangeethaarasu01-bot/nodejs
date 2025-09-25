const express = require('express');
const route = express.Router();
const { getUsers, addUsers, deleteUser, updateUser } = require('../controllers/userController');

route.post('/add', addUsers);

route.get('/', getUsers);

route.delete('/:id', deleteUser);

route.put('/:id', updateUser);

module.exports = route;
