const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

module.exports = sequelize.define('Product', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.TEXT,
  },
  description: {
    type: DataTypes.TEXT,
  },
  metaTitle: {
    type: DataTypes.TEXT,
  },
  metaDescription: {
    type: DataTypes.TEXT,
  },
  category: {
    type: DataTypes.TEXT,
  },
  subCategory: {
    type: DataTypes.TEXT,
  },
  subCategoryId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'SubCategory',
      key: 'id'
    }
  },
  thumbnailImage: {
    type: DataTypes.JSON
  },
  galleryImage: {
    type: DataTypes.JSON
  },
  price: {
    type: DataTypes.STRING
  },
  offerPrice: {
    type: DataTypes.STRING
  },
  gst: {
    type: DataTypes.STRING
  },
  lable: {
    type: DataTypes.STRING
  },
  additionalInformation: {
    type: DataTypes.TEXT('long')
  },
  totalOrders: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  remarks: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  status:  {
    type: DataTypes.ENUM("active","inactive"),
    defaultValue: "active"
  }

}, {
  tableName: 'Product',
  timestamps: true,
});

