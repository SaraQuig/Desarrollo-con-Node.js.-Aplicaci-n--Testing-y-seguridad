//Aqui se maneja toda la logica de productos
const  sequelize  = require('../libs/sequelize');
const { models } = require('../libs/sequelize');
//try catch: es una estructura de control que nos permite manejar errores en nuestro codigo de manera mas elegante
//se ejecuta todo lo de try si no hay errores, si hay errores se ejecuta el catch

//funcion para obtener todos los productos
const getAllProducts = async () => {
  try {
    // const query = 'SELECT * FROM tasks'; //query para obtener todos los productos
    const data = await models.Product.findAll({
      include: ['category'] //incluyendo la relacion con la categoria
    }); //ejecutando el query
    return{
      data
    }
  } catch (error) {
    console.log(error);
  }
};

//funcion para crear un nuevo producto
const createNewProduct = async (body) => {
  try {
    const newProducto = await models.Product.create(body);
    return newProducto;
  } catch (error) {
    console.log(error);
  }
};

//funcion para actualizar un producto
const updateProduct = async (id, body) => {
  try {
    const producto = await models.Product.findByPk(id);
    if (!producto) {
      return {
        error: 'Product not found',
      }
    }
    const response = await producto.update(body);
    return response;
  } catch (error) {
    console.log(error);
  }
};

//funcion para eliminar un producto
const deleteProduct = async (id) => {
  try {
    const producto = await models.Product.findByPk(id);
    if (!producto) {
      return {
        error: 'Product not found',
      }
    }
    await producto.destroy();
    return { message: 'Product deleted successfully' };
  } catch (error) {
    console.log(error);
  }
};


//funcion para obtener un producto por id
const obtenerProductoPorId = async (id) => {
  try {
    const producto = await models.Product.findByPk(id);
    if (!producto) {
      return {
        message: 'Product not found',
      }
    }
    return producto;
  } catch (error) {
    console.log(error);
  }
};

//exportando las funciones para usarlas en otros archivos
module.exports = {
  getAllProducts,
  createNewProduct,
  updateProduct,
  deleteProduct,
  obtenerProductoPorId,
};
