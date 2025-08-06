const sequelize = require('../config/database');
const User = require('./user.model');
const Car = require('./car.model');
const Order = require('./order.model');
const Review = require('./review.model');
const Payment = require('./payment.model');
const Notification = require('./notification.model');



const db = {};

db.sequelize = sequelize;
db.User = User;
db.Car = Car;
db.Order = Order;
db.Review = Review;
db.Payment = Payment;
db.Notification = Notification;


module.exports = db;
