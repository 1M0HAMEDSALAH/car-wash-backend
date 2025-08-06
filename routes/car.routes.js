const express = require('express');
const router = express.Router();
const carController = require('../controllers/car.controller');
const auth = require('../middlewares/auth.middleware');

router.post('/', auth, carController.addCar);
router.get('/', auth, carController.getMyCars);
router.delete('/:id', auth, carController.deleteCar);

module.exports = router;
