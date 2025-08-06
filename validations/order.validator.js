// const { body, param } = require('express-validator');
// const moment = require('moment');

// exports.createOrderValidation = [
//   body('car_id')
//     .notEmpty().withMessage('معرف السيارة مطلوب')
//     .isInt().withMessage('معرف السيارة يجب أن يكون رقماً'),

//   body('service_type')
//     .notEmpty().withMessage('نوع الخدمة مطلوب')
//     .isIn(['internal', 'external', 'full']).withMessage('نوع الخدمة غير صالح'),

//   body('location')
//     .notEmpty().withMessage('الموقع مطلوب')
//     .isLength({ max: 255 }).withMessage('الموقع يجب ألا يتجاوز 255 حرفاً'),

//   body('date')
//     .notEmpty().withMessage('التاريخ مطلوب')
//     .isDate().withMessage('صيغة التاريخ غير صالحة')
//     .custom((value) => {
//       if (moment(value).isBefore(moment(), 'day')) {
//         throw new Error('لا يمكن حجز موعد في الماضي');
//       }
//       return true;
//     }),

//   body('time')
//     .notEmpty().withMessage('الوقت مطلوب')
//     .matches(/^([01]\d|2[0-3]):([0-5]\d)$/).withMessage('صيغة الوقت غير صالحة (HH:MM)'),

//   body('price')
//     .optional()
//     .isFloat({ min: 0 }).withMessage('السعر يجب أن يكون رقم موجب')
// ];

// exports.orderIdValidation = [
//   param('id')
//     .notEmpty().withMessage('معرف الطلب مطلوب')
//     .isInt().withMessage('معرف الطلب يجب أن يكون رقماً')
// ];
