const express = require('express');
const categoryServices = require('../services/servicesCategory'); //importando la logica de productos Services
const router = express.Router();

const validatorHendler = require('../middleware/validator.handler'); //importando el validador
const { createCategorySchema, updateCategorySchema, getCategorySchema,} = require('../schema/schemaCategory'); //importando los esquemas de validacion

//async: sirve para que una funcion espere una respuesta antes de continuar
//await: hace que una funcion async espere una promesa (promesa es un valor que puede estar disponible ahora, en el futuro o nunca)

//metodo get - obtener todos las categorias
router.get('/', async (req, res, next) => {
  try {
    const category = await categoryServices.getAllCategory(req, res); //con esto estamos retornando los productos
    res.json(category);
  } catch (error) {
    next(error); //pasando el error al middleware de manejo de errores
  }
});

//metodo post - crear un nueva categoria
router.post('/', validatorHendler(createCategorySchema, 'body'), //aqui es body porque desde ahi saca la información
  async (req, res) => {
  try {
    const body = req.body;
    const newCategory = await categoryServices.createCategory(body);
    res.json(newCategory);
  } catch (error) {
    next(error);
  }
});

//metodo patch - actualizar una categoria
router.patch('/:id', validatorHendler(getCategorySchema, 'params'), //validando el id que viene por parametros
  validatorHendler(updateCategorySchema, 'body'), //validando el cuerpo de la peticion
  async (req, res, next) => {
  try {
    const { id } = req.params;
    const body = req.body;
    const updateCategory = await categoryServices.updateCategory(id, body);
    res.json(updateCategory);
  } catch (error) {
    next(error);
  }
});

//metodo delete - eliminar un producto
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleteCategory = await categoryServices.deleteCategory(id);
    res.json(deleteCategory);
  } catch (error) {
    next(error);
  }
});

//metodo get - obtener un categoria por id
router.get(
  '/:id',
  validatorHendler(getCategorySchema, 'params'), //aqui es params porque la información viene de los parametros
  async (req, res) => {
    try {
      const { id } = req.params;
      const obtenerCategory = await categoryServices.obtenerCategoryPorId(id);
      res.json(obtenerCategory);
    } catch (error) {
      next(error);
    }
  },
);

module.exports = router;
