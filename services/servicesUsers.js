const id = require('faker/lib/locales/id_ID');
const { pool } = require('../libs/postgres'); //sirve para conectar a la base de datos
const { models } = require('../libs/sequelize'); //sirve para conectar a la base de datos
const { de } = require('faker/lib/locales');
const { boom } = require('@hapi/boom');

//Aqui se maneja toda la logica de usuarios
const getAllUsers = async () => {
  //Otra forma de obtener los usuarios usando SQL puro
  // try {
  //     const query = 'SELECT * FROM tasks'; //query para obtener todos los productos
  //     const response = await pool.query(query);
  //     return response.rows;
  //   } catch (error) {
  //     console.log(error);
  //   }
  const response = await models.User.findAll({include: ['clients']});
  return response;
};
const findOne = async (id) => {
  try {
    const user = await models.User.findByPk(id);
    if (!user) {
      throw boom;
    }
    return user;
  } catch (error) {
    console.log(error);
  }
};

const createUser = async (body) => {
  try {
    const newUser = await models.User.create(body);
    return {
      user: newUser,
      message: 'User created successfully',
    };
  } catch (error) {
    console.log(error);
  }
};

const updateUser = async (id, body) => {
  try {
    const user = await models.User.findByPk(id); //localizar el usuario por su id
    if (!user) {
      return {
        error: 'User not found',
      };
    }
    const response = await user.update(body); //actualizar el usuario
    return response;
  } catch (error) {
    console.log(error);
  }
};

const deleteUser = async (id) => {
  try {
    const user = await models.User.findByPk(id); //localizar el usuario por su id
    if (!user) {
      return {
        error: 'User not found',
      };
    }
    await user.destroy(); //eliminar el usuario
    return {
      message: 'User deleted successfully',
      id,
    };
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
  findOne,
};
