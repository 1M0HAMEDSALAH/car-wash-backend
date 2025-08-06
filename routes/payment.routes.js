const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/payment.controller');
const auth = require('../middlewares/auth.middleware');

router.post('/', auth, paymentController.createPayment);
router.patch('/:payment_id/confirm', auth, paymentController.confirmPayment);

module.exports = router;
