const { Notification } = require('../models');
const ResponseModel = require('../models/ResponseModel');
const socketService = require('../services/socket.service');
const response = new ResponseModel();

exports.sendNotification = async (req, res) => {
  try {
    const { user_id, message } = req.body;

    const notification = await Notification.create({
      user_id,
      message
    });

    const io = socketService.getIO();
    io.to(`user-${user_id}`).emit('newNotification', notification);

    response.setSuccess('تم إرسال الإشعار وتسجيله', notification, 201).send(res);
  } catch (err) {
    response.setError('فشل إرسال الإشعار', err.message, 500).send(res);
  }
};
