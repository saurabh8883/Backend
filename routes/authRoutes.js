const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validateRequest = require('../middleware/validateRequest');
const { register, login, profile } = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

// Register
router.post('/register', 
  [body('name').notEmpty().withMessage('Name is required'),
   body('email').isEmail().withMessage('Valid email required'),
   body('password').isLength({ min: 6 }).withMessage('Password min 6 chars')],
  validateRequest,
  register
);

// Login
router.post('/login', 
  [body('email').isEmail(), body('password').notEmpty()], 
  validateRequest, 
  login
);

// Profile
router.get('/profile', authMiddleware, profile);

module.exports = router;
