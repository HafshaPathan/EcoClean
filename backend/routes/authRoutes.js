
const express = require('express');

const router = express.Router();

const {
  registerCitizen,
  loginUser
} = require('../controllers/authController');

// Citizen registration
router.post('/register/citizen', registerCitizen);

// Login for all account roles
router.post('/login', loginUser);

module.exports = router;
