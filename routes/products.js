const express = require('express');
const productServices = require('../services/servicesProduct'); //importando la logica de productos Services
const router = express.Router();

const validatorHendler = require('../middleware/validator.handler'); //importando el validador
const { schemaProductCreate,   updateSchemaProduct,   getProductSchema, } = require('../schema/schemaProduct'); //importando los esquemas de validacion

//async: sirve para que una funcion espere una respuesta antes de continuar
//await: hace que una funcion async espere una promesa (promesa es un valor que puede estar disponible ahora, en el futuro o nunca)

//metodo get - obtener todos los productos
router.get('/', async (resq, res, next) => {
  try {
    const products = await productServices.getAllProducts(resq, res); //con esto estamos retornando los productos
    res.json(products);
  } catch (error) {
    next(error); //pasando el error al middleware de manejo de errores
  }
});

//metodo post - crear un nuevo producto
router.post('/', validatorHendler(schemaProductCreate, 'body'), //aqui es body porque desde ahi saca la información
  async (req, res) => {
  const createProduct = await productServices.createNewProduct(req, res);
  return createProduct;
});

//metodo patch - actualizar un producto
router.patch('/:id', validatorHendler(getProductSchema, 'params'), //validando el id que viene por parametros
  validatorHendler(updateSchemaProduct, 'body'), //validando el cuerpo de la peticion
  async (req, res) => {
  const updateProduct = await productServices.updateProduct(req, res);
  res.json(updateProduct);
});

//metodo delete - eliminar un producto
router.delete('/:id', async (req, res) => {
  const deleteProduct = await productServices.deleteProduct(req, res);
  return deleteProduct;
});

//metodo get - obtener un producto por id
router.get(
  '/:id',
  validatorHendler(getProductSchema, 'params'), //aqui es params porque la información viene de los parametros
  async (req, res) => {
    const obtenerProducto = await productServices.obtenerProductoPorId(
      req,
      res,
    );
    return obtenerProducto;
  },
);

module.exports = router;
