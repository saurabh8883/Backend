const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { addProduct, getProducts } = require('../controllers/productController');

// Add Product (Protected)
router.post('/', authMiddleware, addProduct);

// Get Products
router.get('/', getProducts);

module.exports = router;
