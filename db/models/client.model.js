//definiendo las constantes necesarias de sequelize para definir el modelo de la tabla
const {Model, DataTypes, Sequelize} = require('sequelize');
const {USER_TABLE} = require('./user.model')
const CLIENT_TABLE = 'clients'; //definiendo el nombre de la tabla
//definiendo el esquema de la tabla
const ClientSchema = {
  id: {
    allowNull: false, //no puede ser nulo
    autoIncrement: true, //se auto incrementa solo
    primaryKey: true, //es la llave primaria
    type: DataTypes.INTEGER, //tipo de dato entero
  },
  name: {
    allowNull: false,
    type: DataTypes.STRING
  },
  last_name:{
    allowNull: false,
    type: DataTypes.STRING,
    field: 'last_name'
  },
  phone:{
    allowNull: false,
    type: DataTypes.STRING,
  },
  createdAt: {
    allowNull: false,
    type: DataTypes.DATE,
    field: 'created_at', //nombre de la columna en la base de datos
    defaultValue: Sequelize.NOW, //valor por defecto es la fecha actual
  },
  userId: {
    field: 'user_id',
    allowNull: false,
    type: DataTypes.INTEGER,
    unique: true,
    references: {
      model: USER_TABLE,
      key: 'id',
    },
  onUpdate: 'CASCADE', //si se actualiza el id del usuario, se actualiza en la tabla cliente
  onDelete: 'SET NULL', //si se elimina el usuario, se pone en null el userId del cliente
  }
};

//heredando de clase Client
class Client extends Model {
  static associate(models) {
    //definiendo las relaciones con otros modelos
    this.belongsTo(models.User, {as: 'user'}); //un cliente pertenece a un usuario
  }
  static config(sequelize) {
    return {
      sequelize,
      tableName: CLIENT_TABLE,
      modelName: 'Client',
      timestamps: false,
    }
  }
}

//exportando las constantes para usarlas en otros archivos
module.exports = {Client, ClientSchema, CLIENT_TABLE, };
