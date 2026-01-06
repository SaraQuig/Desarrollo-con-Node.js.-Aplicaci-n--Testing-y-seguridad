
const { Model, DataTypes, Sequelize } = require('sequelize');
const { CATEGORY_TABLE } = require('../models/category.model');
const PRODUCT_TABLE = 'products'; //definiendo el nombre de la tabla


const ProductSchema = {
  id: {
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
    type: DataTypes.INTEGER,
  },
  name: {
    allowNull: false,
    type: DataTypes.STRING,
  },
  description: {
    allowNull: false,
    type: DataTypes.TEXT,
  },
  price: {
    allowNull: false,
    type: DataTypes.INTEGER,
  },
  create_at: {
    allowNull: false,
    type: DataTypes.DATE,
    field: 'create_at',
    defaultValue: Sequelize.NOW,
  },
  categoryId: {
    field: 'category_id',
    allowNull: false,
    type: DataTypes.INTEGER,
    references: {
      model: CATEGORY_TABLE,
      key: 'id',
    },
  onUpdate: 'CASCADE', //si se actualiza el id de la categoría, se actualiza en la tabla producto
  onDelete: 'SET NULL', //si se elimina la categoría, se pone en null el categoryId del producto
  }
}

class Product extends Model {

  static associate(models) {
    //definiendo las relaciones con otros modelos
    this.belongsTo(models.Category, { as: 'category' });
  }

  static config(sequelize) {
    return {
      sequelize,
      tableName: PRODUCT_TABLE,
      modelName: 'Product',
      timestamps: false,
    }
  }

}

module.exports = {PRODUCT_TABLE, ProductSchema, Product};
