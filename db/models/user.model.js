//definiendo las constantes necesarias de sequelize para definir el modelo de la tabla
const {Model, DataTypes, Sequelize} = require('sequelize');

const USER_TABLE = 'users'; //definiendo el nombre de la tabla
//definiendo el esquema de la tabla
const UserSchema = {
  id: {
    allowNull: false, //no puede ser nulo
    autoIncrement: true, //se auto incrementa solo
    primaryKey: true, //es la llave primaria
    type: DataTypes.INTEGER, //tipo de dato entero
  },
  email: {
    allowNull: false,
    type: DataTypes.STRING,
    unique: true, //no se pueden repetir los correos
  },
  password:{
    allowNull: false,
    type: DataTypes.STRING,
  },
  role:{
    allowNull: false,
    type: DataTypes.STRING,
    defaultValue: 'client', //valor por defecto es customer
  },
  createdAt: {
    allowNull: false,
    type: DataTypes.DATE,
    field: 'created_at', //nombre de la columna en la base de datos
    defaultValue: Sequelize.NOW, //valor por defecto es la fecha actual
  },
};

//heredando de clase User
class User extends Model {
  static associate(models) {
    //definiendo las relaciones con otros modelos
    this.hasOne(models.Client, {as: 'clients', foreignKey: 'userId'}); //un usuario tiene muchos clientes

  }
  static config(sequelize) {
    return {
      sequelize,
      tableName: USER_TABLE,
      modelName: 'User',
      timestamps: false,
    }
  }
}

//exportando las constantes para usarlas en otros archivos
module.exports = {USER_TABLE, UserSchema, User};
