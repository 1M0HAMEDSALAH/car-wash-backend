const io = require('socket.io-client');
const socket = io('http://localhost:5000');

socket.on('connect', () => {
  console.log('Connected:', socket.id);

  // انضم لغرفة الطلب
  socket.emit('joinOrderRoom', 1);

  // اختبر وصول العامل
  socket.emit('workerArrived', { id: 1 });

  // اختبر إنهاء الطلب
  setTimeout(() => {
    socket.emit('orderFinished', { id: 1 });
  }, 2000);
});

socket.on('workerArrived', (data) => {
  console.log('workerArrived event:', data);
});

socket.on('orderFinished', (data) => {
  console.log('orderFinished event:', data);
});
