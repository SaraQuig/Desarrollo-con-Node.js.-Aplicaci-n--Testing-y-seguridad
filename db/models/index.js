const {User, UserSchema} = require('../models/user.model');
const {Client, ClientSchema} = require('../models/client.model');
const {Category, CategorySchema} = require('./category.model');
const {Product, ProductSchema} = require('../models/product.model');

function setupModels(sequelize){
  //Inicializando los modelos
  User.init(UserSchema, User.config(sequelize)); //Inicializando el modelo de User
  Client.init(ClientSchema, Client.config(sequelize)); //Inicializando el modelo de Client
  Category.init(CategorySchema, Category.config(sequelize)); //Inicializando el modelo de Category
  Product.init(ProductSchema, Product.config(sequelize)); //Inicializando el modelo de Product

  //Asociaciones
  User.associate(sequelize.models);
  Client.associate(sequelize.models);
  Category.associate(sequelize.models);
  Product.associate(sequelize.models);
}

module.exports = setupModels;
