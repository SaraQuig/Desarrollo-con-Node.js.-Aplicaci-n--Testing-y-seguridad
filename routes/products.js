const express = require('express');
const productServices = require('../services/servicesProduct'); //importando la logica de productos Services
const router = express.Router();

const validatorHendler = require('../middleware/validator.handler'); //importando el validador
const { schemaProductCreate,   updateSchemaProduct,   getProductSchema, } = require('../schema/schemaProduct'); //importando los esquemas de validacion
const { ne } = require('faker/lib/locales');

//async: sirve para que una funcion espere una respuesta antes de continuar
//await: hace que una funcion async espere una promesa (promesa es un valor que puede estar disponible ahora, en el futuro o nunca)

//metodo get - obtener todos los productos
router.get('/', async (req, res, next) => {
  try {
    const products = await productServices.getAllProducts(); //con esto estamos retornando los productos
    res.send({products});
  } catch (error) {
    next(error); //pasando el error al middleware de manejo de errores
  }
});

//metodo post - para crear un nuevo producto
router.post('/', validatorHendler(schemaProductCreate, 'body'), //aqui es body porque desde ahi saca la información
  async (req, res, next) => {
  try {
    const body = req.body;
    const createProduct = await productServices.createNewProduct(body);
    res.send({createProduct});
  } catch (error) {
    next(error); //pasando el error al middleware de manejo de errores
  }
});

//metodo patch - actualizar un producto
router.patch('/:id', validatorHendler(getProductSchema, 'params'), //validando el id que viene por parametros
  validatorHendler(updateSchemaProduct, 'body'), //validando el cuerpo de la peticion
  async (req, res, next) => {
  try {
    const { id } = req.params;
    const body = req.body;
    const updateProduct = await productServices.updateProduct(id, body);
    res.send({updateProduct});
  } catch (error) {
    next(error); //pasando el error al middleware de manejo de errores
  }
});

//metodo delete - eliminar un producto
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleteProduct = await productServices.deleteProduct(id);
    return res.send({deleteProduct});
  } catch (error) {
    next(error); //pasando el error al middleware de manejo de errores
  }
});

//metodo get - obtener un producto por id
router.get(
  '/:id',
  validatorHendler(getProductSchema, 'params'), //aqui es params porque la información viene de los parametros
  async (req, res, next) => {
    try {
      const {id }= req.params;
      const producto = await productServices.obtenerProductoPorId(id);
      return res.send({producto});
    } catch (error) {
      next(error); //pasando el error al middleware de manejo de errores
    }
  },
);

module.exports = router;
