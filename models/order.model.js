const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./user.model');
const Car = require('./car.model');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  worker_id: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  car_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  service_type: {
    type: DataTypes.ENUM('exterior', 'interior', 'full'),
    allowNull: false
  },
  location: {
    type: DataTypes.JSON, // { latitude: ..., longitude: ... }
    allowNull: false
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  time: {
    type: DataTypes.TIME,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('pending', 'accepted', 'in_progress', 'completed', 'cancelled'),
    defaultValue: 'pending'
  },
  price: {
    type: DataTypes.DECIMAL(10, 2)
  }
}, {
  timestamps: false,
  tableName: 'Orders'
});

// العلاقات
User.hasMany(Order, { foreignKey: 'user_id' });
Order.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Order, { foreignKey: 'worker_id', as: 'assignedOrders' });
Order.belongsTo(User, { foreignKey: 'worker_id', as: 'worker' });

Car.hasMany(Order, { foreignKey: 'car_id' });
Order.belongsTo(Car, { foreignKey: 'car_id' });

module.exports = Order;
