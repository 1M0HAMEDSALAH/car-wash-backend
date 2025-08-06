const { Order, Car } = require('../models');
const ResponseModel = require('../models/ResponseModel');
const response = new ResponseModel();


exports.createOrder = async (req, res) => {
  try {
    const { car_id, service_type, location, date, time, price } = req.body;

    // تحقق إن السيارة تبع المستخدم
    const car = await Car.findOne({ where: { id: car_id, user_id: req.user.id } });
    if (!car) return res.status(400).json({ message: 'السيارة غير موجودة أو غير مرخصة للمستخدم' });

    const orderResponse = await Order.create({
      user_id: req.user.id,
      car_id,
      service_type,
      location,
      date,
      time,
      price
    });

    response.setSuccess('تم إنشاء الطلب بنجاح', orderResponse, 200).send(res);
  } catch (err) {
    console.error('Order creation error:', err);
    response.setError('حدث خطأ أثناء إنشاء الطلب', err.message, 500).send(res);
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.findAll({
      where: { user_id: req.user.id },
      include: ['worker', 'Car']
    });

    if (orders.length === 0) {
      return response.setSuccess('لا توجد طلبات مسجلة', {total: 0 , orders: []}, 200).send(res);
    }

    response.setSuccess('تم جلب الطلبات بنجاح',  orders ).send(res);
  } catch (err) {
    console.error('Error fetching orders:', err);
    response.setError('حدث خطأ أثناء جلب الطلبات', err.message, 500).send(res);
  }
};

exports.acceptOrder = async (req, res) => {
  try {
    const orderId = req.params.id;

    // تحقق إن الطلب موجود وحالته pending
    const order = await Order.findOne({
      where: { id: orderId, status: 'pending' }
    });

    if (!order)
      return response.setError('الطلب غير موجود أو تم قبوله من عامل آخر', null, 400).send(res);

    // تحديث حالة الطلب وربط العامل به
    order.status = 'accepted';
    order.worker_id = req.user.id;

    await order.save();

    response.setSuccess('تم قبول الطلب بنجاح', order).send(res);
  } catch (err) {
    console.error('Error accepting order:', err);
    response.setError('فشل في قبول الطلب', err.message, 500).send(res);
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const orderId = req.params.id;
    const { status } = req.body;

    const validStatuses = ['in_progress', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return response.setError('الحالة غير مسموح بها', null, 400).send(res);
    }

    const order = await Order.findOne({
      where: { id: orderId, worker_id: req.user.id }
    });

    if (!order) return response.setError('طلب غير موجود أو ليس من مهامك', null, 400).send(res);

    order.status = status;
    await order.save();

    response.setSuccess('تم تحديث حالة الطلب', order).send(res);
  } catch (err) {
    console.error('Error updating status:', err);
    response.setError('فشل في تحديث الحالة', err.message, 500).send(res);
  }
};
