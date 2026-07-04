const express = require('express');;
const router = express.Router();
const {getAllEmployees} = require('../controllers/employee.controller');

// Make sure you import getAllEmployees at the top!
router.get('/employees', getAllEmployees);

module.exports = router;