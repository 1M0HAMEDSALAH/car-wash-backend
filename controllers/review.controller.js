const { Review, Order } = require('../models');
const ResponseModel = require('../models/ResponseModel');
const response = new ResponseModel();

exports.createReview = async (req, res) => {
  try {
    const { order_id, rating, comment } = req.body;

    // تأكد إن الطلب يخص المستخدم وانتهى فعلاً
    const order = await Order.findOne({
      where: { id: order_id, user_id: req.user.id, status: 'completed' }
    });

    if (!order) {
      return response.setError('الطلب غير صالح أو لم يكتمل بعد', null, 400).send(res);
    }

    const existingReview = await Review.findOne({ where: { order_id } });
    if (existingReview) {
      return response.setError('تم تقييم هذا الطلب من قبل', null, 409).send(res);
    }

    const review = await Review.create({ order_id, rating, comment });
    response.setSuccess('تم إضافة التقييم بنجاح', review, 201).send(res);
  } catch (err) {
    response.setError('حدث خطأ أثناء إرسال التقييم', err.message, 500).send(res);
  }
};
