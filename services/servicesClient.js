const id = require('faker/lib/locales/id_ID');
const { pool } = require('../libs/postgres'); //sirve para conectar a la base de datos
const { models } = require('../libs/sequelize'); //sirve para conectar a la base de datos
const { de } = require('faker/lib/locales');
const { boom } = require('@hapi/boom');

//Aqui se maneja toda la logica de usuarios
const getAllClients = async () => {
  //Otra forma de obtener los usuarios usando SQL puro
  // try {
  //     const query = 'SELECT * FROM tasks'; //query para obtener todos los productos
  //     const response = await pool.query(query);
  //     return response.rows;
  //   } catch (error) {
  //     console.log(error);
  //   }
  const response = await models.Client.findAll({include: ['user']});
  return response;
};
const findOne = async (id) => {
  try {
    const client = await models.Client.findByPk(id);
    if (!client) {
      throw boom;
    }
    return client;
  } catch (error) {
    console.log(error);
  }
};

const createClient = async (body) => {
  try {
    const newUser = await models.User.create(body.user);
    const newClient = await models.Client.create(
      {...body,
      userId: newUser.id
    });
    return {
      client: newClient,
      message: 'Client created successfully',
    };
  } catch (error) {
    console.log(error);
  }
};

const updateClient = async (id, body) => {
  try {
    const client = await models.Client.findByPk(id); //localizar el cliente por su id
    if (!client) {
      return {
        error: 'Client not found',
      };
    }
    const response = await client.update(body); //actualizar el cliente
    return response;
  } catch (error) {
    console.log(error);
  }
};

const deleteClient = async (id) => {
  try {
    const client = await models.Client.findByPk(id); //localizar el cliente por su id
    if (!client) {
      return {
        error: 'Client not found',
      };
    }
    await client.destroy(); //eliminar el cliente
    return {
      message: 'Client deleted successfully',
      id,
    };
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  getAllClients,
  createClient,
  updateClient,
  deleteClient,
  findOne,
};
