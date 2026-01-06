//conexion a la base de datos postgres
//pool optimiza la conexion a la base de datos, para que pueda aceptar muchas peticiones
//para evitar la sobrecarga

// const { Pool } = require('pg');

// //constante para usar las variables de entorno definidas en config.js
// const {config} = require('../config/config');
// //usando las variables de entorno para la conexion a la base de datos
// //encodeURIComponent: codifica los caracteres especiales para que no haya problemas de conexion
// const USER = encodeURIComponent(config.dbUser);
// const PASSWORD = encodeURIComponent(config.dbPassword);
// const URI = 'postgresql://' + USER + ':' + PASSWORD + '@' + config.dbHost + ':' + config.dbPort + '/' + config.dbName;

// const pool = new Pool({
//   connectionString: URI,
// });

// module.exports = { pool };
