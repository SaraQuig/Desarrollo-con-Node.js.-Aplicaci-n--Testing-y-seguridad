const { Sequelize } = require('sequelize');
const setupModels = require('../db/models/index');

const {config} = require('../config/config');
//usando las variables de entorno para la conexion a la base de datos
//encodeURIComponent: codifica los caracteres especiales para que no haya problemas de conexion
const USER = encodeURIComponent(config.dbUser);
const PASSWORD = encodeURIComponent(config.dbPassword);
const URI = 'postgres://' + USER + ':' + PASSWORD + '@' + config.dbHost + ':' + config.dbPort + '/' + config.dbName;

const sequelize = new Sequelize(URI, {
  dialect: 'postgres',
  logging: false, //ara poder ver las consultas que se hacen a la base de datos
})

setupModels(sequelize); //configurando los modelos
//Esta parte solo se necesita si no se esta trabajando a tra vez de migraciones
//sequelize.sync(); //sincronizando los modelos con la base de datos

// Exportando el objeto sequelize y los modelos
const models = sequelize.models;

module.exports = { sequelize, models };
