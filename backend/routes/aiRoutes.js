const express = require('express');
const { getRecommendation } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/recommend').post(protect, getRecommendation);

module.exports = router;
