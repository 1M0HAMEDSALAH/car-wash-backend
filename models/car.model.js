const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./user.model');

const Car = sequelize.define('Car', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  model: {
    type: DataTypes.STRING,
    allowNull: false
  },
  plate_number: {
    type: DataTypes.STRING,
    allowNull: false
  },
  color: {
    type: DataTypes.STRING
  }
}, {
  timestamps: false,
  tableName: 'cars'
});

// علاقة المستخدم مع السيارات
User.hasMany(Car, { foreignKey: 'user_id' });
Car.belongsTo(User, { foreignKey: 'user_id' });

module.exports = Car;
