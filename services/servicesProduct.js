//Aqui se maneja toda la logica de productos
const faker = require('faker'); //definiendo una variable para usar la libreria faker que nos dara datos falsos

const boom = require('@hapi/boom'); //libreria para manejar errores de una manera mas elegante

//try catch: es una estructura de control que nos permite manejar errores en nuestro codigo de manera mas elegante
//se ejecuta todo lo de try si no hay errores, si hay errores se ejecuta el catch

//funcion para obtener todos los productos
const getAllProducts = async (req, res) => {
  try {
    const price = allPrice()
    const products = [];
    const { size } = req.query;
    const limit = size || 10;
    for (let index = 0; index < limit; index++) {
      products.push({
        name: faker.commerce.productName(),
        price: parseInt(faker.commerce.price(), 10),
        image: faker.image.imageUrl(),
      });
    }
    return products;
  } catch (error) {
    console.log(error);
  }
};

//funcion para crear un nuevo producto
const createNewProduct = async (req, res) => {
  try {
    const body = req.body; //body tiene el cuerpo de toda la informacion
    console.log(body);
    res.json({
      ok: true,
      data: body,
    });
  } catch (error) {
    console.log(error);
  }
};

//funcion para actualizar un producto
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    // if (id != 1) {
    //   throw boom.notFound('Producto no encontrado');
    // }
    const body = req.body;
    res.json({
      message: 'sucess',
      product: body,
      id,
    });
  } catch (error) {
    console.log(error);
  }
};

//funcion para eliminar un producto
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    res.json({
      message: 'deleted',
      id,
    });
  } catch (error) {
    console.log(error);
  }
};

//funcion para obtener un producto por id
const obtenerProductoPorId = async (req, res) => {
  try {
    console.log(req.params); //params: son los parametros que va a recibir la url
    const { id } = req.params;
    res.json([
      { id: id, name: 'Producto A', price: 100, category: 'Tecnologia' },
      { id: id, name: 'Producto B', price: 200, category: 'Electronica' },
      { id: id, name: 'Producto C', price: 300, category: 'Belleza' },
    ]);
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
