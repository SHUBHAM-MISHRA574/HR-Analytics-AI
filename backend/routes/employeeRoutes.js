const express = require('express');
const { addEmployee, getEmployees, searchEmployee } = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/').post(protect, addEmployee).get(protect, getEmployees);
router.route('/search').get(protect, searchEmployee);

module.exports = router;
