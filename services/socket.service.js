// const { Order } = require('../models');

// socket.on('workerArrived', async ({ orderId }) => {
//   try {
//     const order = await Order.findByPk(orderId);
//     if (!order) return;

//     order.status = 'in_progress';
//     await order.save();

//     io.to(`order-${orderId}`).emit('workerArrived', {
//       message: 'العامل وصل إلى الموقع',
//       orderId,
//       status: 'in_progress'
//     });

//     console.log(`🚗 الحالة أصبحت in_progress للطلب ${orderId}`);
//   } catch (err) {
//     console.error('❌ خطأ أثناء تحديث الحالة إلى in_progress:', err);
//   }
// });

// socket.on('orderFinished', async ({ orderId }) => {
//   try {
//     const order = await Order.findByPk(orderId);
//     if (!order) return;

//     order.status = 'completed';
//     await order.save();

//     io.to(`order-${orderId}`).emit('orderFinished', {
//       message: 'تم إنهاء الطلب بنجاح',
//       orderId,
//       status: 'completed'
//     });

//     console.log(`✅ الحالة أصبحت completed للطلب ${orderId}`);
//   } catch (err) {
//     console.error('❌ خطأ أثناء تحديث الحالة إلى completed:', err);
//   }
// });
