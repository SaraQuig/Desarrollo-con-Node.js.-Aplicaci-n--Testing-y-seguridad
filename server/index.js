const productRouter = require('../routes/products');
const usersRouter = require('../routes/users');
const categoryRouter = require('../routes/category');

const express = require('express');
const clientRouter = require('../routes/client');

function apiRouter(app) {

  //esta constante maneja una determinada entripoin en comun para todos los que vayamos creando
  const router = express.Router();
  app.use('/api/v1', router);

  //definiendo las rutas
  router.use('/products', productRouter);
  router.use('/users', usersRouter);
  router.use('/clients', clientRouter);
  router.use('/categories', categoryRouter);

}

module.exports = apiRouter;
