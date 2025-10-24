const { DataTypes } = require('sequelize');
const sequelize = require('../config/db'); 

module.exports = sequelize.define('Customers', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  userName: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  password: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  address: {
    type: DataTypes.TEXT,
  },
  city: {
    type: DataTypes.TEXT,
  },
  state: {
    type: DataTypes.TEXT,
  },
  country: {
    type: DataTypes.TEXT,
  },
  postalCode: {
    type: DataTypes.STRING,
  },
  remarks: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  isB2B: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  businessName: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  role: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  // type: {
  //   type: DataTypes.ENUM('shop', 'business', 'school', 'college'),
  // },
  status: {
    type: DataTypes.ENUM('active', 'inactive'),
    defaultValue: "active",
  },

}, {
  tableName: 'Customers',
  timestamps: true,
});


