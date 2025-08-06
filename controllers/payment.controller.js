const { Payment, Order } = require('../models');
const ResponseModel = require('../models/ResponseModel');
const response = new ResponseModel();

exports.createPayment = async (req, res) => {
  try {
    const { order_id, method, amount } = req.body;

    const order = await Order.findOne({
      where: { id: order_id, user_id: req.user.id }
    });

    if (!order) return response.setError('الطلب غير موجود', null, 404).send(res);

    const payment = await Payment.create({
      order_id,
      method,
      amount,
      status: method === 'cash' ? 'paid' : 'pending'
    });

    response.setSuccess('تم تسجيل الدفع', payment, 201).send(res);
  } catch (err) {
    response.setError('خطأ أثناء تنفيذ الدفع', err.message, 500).send(res);
  }
};

exports.confirmPayment = async (req, res) => {
  try {
    const { payment_id } = req.params;

    const payment = await Payment.findByPk(payment_id);
    if (!payment) return response.setError('عملية الدفع غير موجودة', null, 404).send(res);

    payment.status = 'paid';
    await payment.save();

    response.setSuccess('تم تأكيد الدفع بنجاح', payment).send(res);
  } catch (err) {
    response.setError('خطأ أثناء تأكيد الدفع', err.message, 500).send(res);
  }
};
