const express = require('express');
const router = express.Router();
const authmiddleware = require('../middleware/auth.middleware');
const {checkIn, checkOut} = require('../controllers/auth.controller')

router.post('/check-in', authmiddleware,checkIn);
router.post('/check-out', authmiddleware,checkOut);

module.exports =  router;
