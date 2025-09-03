const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');

const authController = new AuthController();

// Route for user login
router.post('/login', authController.login);

// Route for password recovery
router.post('/forgot-password', authController.forgotPassword);

module.exports = router;