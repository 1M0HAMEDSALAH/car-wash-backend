const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notification.controller');
const auth = require('../middlewares/auth.middleware');

router.post('/', auth, notificationController.sendNotification);

module.exports = router;
