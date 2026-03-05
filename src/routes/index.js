const express = require('express');
const usersRoutes = require('./users.routes');
const postsRoutes = require('./posts.routes');

const router = express.Router();

router.use('/users', usersRoutes);
router.use('/posts', postsRoutes);

module.exports = router;
