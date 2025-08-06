const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const auth = require('../middlewares/auth.middleware');

router.post('/', auth, orderController.createOrder);
router.get('/', auth, orderController.getMyOrders);
router.put('/:id/accept', auth, orderController.acceptOrder);
router.put('/:id/status', auth, orderController.updateOrderStatus);


module.exports = router;
