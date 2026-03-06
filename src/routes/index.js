const express = require('express');
const usersRoutes = require('./users.routes');
const postsRoutes = require('./posts.routes');
const testRoutes = require('./test.routes');
const productsRoutes = require('./shopify/products.routes');
const router = express.Router();

router.use('/users', usersRoutes);
router.use('/posts', postsRoutes);
router.use('/test', testRoutes);
router.use('/shopify/products', productsRoutes);
module.exports = router;
