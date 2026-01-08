const Product = require('../models/Product');
const { success } = require('../utils/apiResponse');

// Add Product
exports.addProduct = async (req, res, next) => {
  try {
    const { name, category, price } = req.body;
    const product = new Product({ name, category, price, user: req.user.userId });
    await product.save();
    success(res, "Product added", { product });
  } catch (err) {
    next(err);
  }
};

// Get Products with Pagination & Filtering
exports.getProducts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, category } = req.query;
    const filter = category ? { category } : {};
    const products = await Product.find(filter)
      .populate('user', 'name email')
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await Product.countDocuments(filter);

    success(res, "Products fetched", { total, page: Number(page), products });
  } catch (err) {
    next(err);
  }
};
