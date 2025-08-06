const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIO = require('socket.io');
require('dotenv').config();
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');
const { Order } = require('./models');
const sequelize = require('./config/database');
const authRoutes = require('./routes/auth.routes');
const carRoutes = require('./routes/car.routes');
const orderRoutes = require('./routes/order.routes');
const reviewRoutes = require('./routes/review.routes');
const paymentRoutes = require('./routes/payment.routes');
const notificationRoutes = require('./routes/notification.routes');

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: '*',
  }
});

app.use(cors());
app.use(express.json());

// ✅ Routes
app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/notifications', notificationRoutes);


// 🌐 Home route
app.get('/', (req, res) => res.send('🚗 Car Wash API is running...'));
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// ✅ DB Connect
sequelize.authenticate()
  .then(() => console.log('✅ DB Connected'))
  .catch((err) => console.error('❌ DB Error:', err));

// ✅ WebSocket logic
io.on('connection', (socket) => {
  console.log('📡 مستخدم متصل:', socket.id);

  socket.on('joinOrderRoom', (id) => {
    socket.join(`order-${id}`);
    console.log(`👥 ${socket.id} انضم إلى order-${id}`);
  });

  socket.on('workerLocation', ({ id, location }) => {
    io.to(`order-${id}`).emit('locationUpdate', { id, location });
  });

  // ✅ العامل وصل للموقع
  socket.on('workerArrived', async ({ id }) => {
    try {
      const order = await Order.findByPk(id);
      if (!order) return;
      order.status = 'in_progress';
      await order.save();
      io.to(`order-${id}`).emit('workerArrived', {
        message: 'العامل وصل إلى الموقع',
        id,
        status: 'in_progress'
      });
      console.log(`🚗 الحالة أصبحت in_progress للطلب ${id}`);
    } catch (err) {
      console.error('❌ خطأ أثناء تحديث الحالة إلى in_progress:', err);
    }
  });

  // ✅ الطلب انتهى
  socket.on('orderFinished', async ({ id }) => {
    try {
      const order = await Order.findByPk(id);
      if (!order) return;
      order.status = 'completed';
      await order.save();
      io.to(`order-${id}`).emit('orderFinished', {
        message: 'تم إنهاء الطلب بنجاح',
        id,
        status: 'completed'
      });
      console.log(`✅ الحالة أصبحت completed للطلب ${id}`);
    } catch (err) {
      console.error('❌ خطأ أثناء تحديث الحالة إلى completed:', err);
    }
  });
});


// 🚀 Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
