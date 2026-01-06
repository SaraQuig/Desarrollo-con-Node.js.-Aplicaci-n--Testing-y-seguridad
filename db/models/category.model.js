const Unique = require('faker/lib/unique');
const { allow } = require('joi');
const { Model, DataTypes, Sequelize } = require('sequelize');
const CATEGORY_TABLE = 'categories'; //definiendo el nombre de la tabla

const CategorySchema = {
  id: {
    allowNull: false,
    autoIncrement: true,
    primaryKey: true,
    type: DataTypes.INTEGER,
  },
  name: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  image: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  createdAt: {
    allowNull: false,
    type: DataTypes.DATE,
    field: 'created_at',
    defaultValue: Sequelize.NOW,
  },
};

class Category extends Model {
  static associate(models) {
    //definiendo las relaciones con otros modelos
    this.hasMany(models.Product, {
      as: 'products',
      foreignKey: 'categoryId',
    })
  }
  static config(sequelize) {
    return {
      sequelize,
      tableName: CATEGORY_TABLE,
      modelName: 'Category',
      timestamps: false,
    };
  }
}

module.exports = { CATEGORY_TABLE, CategorySchema, Category };
