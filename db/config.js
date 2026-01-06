const {config} = require('../config/config');
// usando las variables de entorno para la conexion a la base de datos
// encodeURIComponent: codifica caracteres especiales para evitar problemas en la URI
const USER = encodeURIComponent(config.dbUser || '');
const PASSWORD = encodeURIComponent(config.dbPassword || '');
const HOST = config.dbHost || 'localhost';
const PORT = config.dbPort || 5432;
const DB = config.dbName || 'proyecto1';
const URI = 'postgres://' + USER + ':' + PASSWORD + '@' + HOST + ':' + PORT + '/' + DB;

module.exports = {
  development: {
    username: config.dbUser,
    password: config.dbPassword,
    database: config.dbName,
    host: config.dbHost,
    port: config.dbPort,
    url: URI,
    dialect: 'postgres',
  },
  production: {
    username: config.dbUser,
    password: config.dbPassword,
    database: config.dbName,
    host: config.dbHost,
    port: config.dbPort,
    url: URI,
    dialect: 'postgres',
  }
}
