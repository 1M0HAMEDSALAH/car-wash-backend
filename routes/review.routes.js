const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/review.controller');
const auth = require('../middlewares/auth.middleware');

router.post('/', auth, reviewController.createReview);

module.exports = router;
