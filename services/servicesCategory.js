const { models } = require('../libs/sequelize'); //sirve para conectar a la base de datos
const { boom } = require('@hapi/boom');

//Aqui se maneja toda la logica de usuarios
const getAllCategory = async () => {
  //Otra forma de obtener los usuarios usando SQL puro
  // try {
  //     const query = 'SELECT * FROM tasks'; //query para obtener todos los productos
  //     const response = await pool.query(query);
  //     return response.rows;
  //   } catch (error) {
  //     console.log(error);
  //   }
  try {
    const categoryAll = await models.Category.findAll(); //obteniendo todos los productos de la base de datos
    return categoryAll;
  } catch (error) {
    console.log(error);
  }
};


const obtenerCategoryPorId = async (id) => {
  try {
    const categoryOne = await models.Category.findByPk(id, {
      include: ['products'] //incluyendo la relacion con productos
    }); //buscando el producto por su id
    return categoryOne;
  } catch (error) {
    console.log(error);

  }
}

const createCategory = async (body) => {
  try {
    const newCategory = await models.Category.create(body); //creando un nuevo producto
    return newCategory;
  } catch (error) {
    console.log(error);
  }
}

const updateCategory = async (id, body) => {
  try {
    const categoryUpdate = await models.Category.findByPk(id,body); //buscando el producto por su id
    return categoryUpdate;
  } catch (error) {
    console.log(error);
  }
}

const deleteCategory = async (id) => {
  try {
    const categoryDelete = await models.Category.destroy({ where: { id } }); //buscando el producto por su id
    return categoryDelete;
  } catch (error) {
    console.log(error);
  }
}

module.exports = {
  getAllCategory,
  createCategory,
  updateCategory,
  deleteCategory,
  obtenerCategoryPorId
}
