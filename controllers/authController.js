const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { success, error } = require('../utils/apiResponse');

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return error(res, "User already exists");

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    success(res, "User registered successfully", { userId: user._id });
  } catch (err) {
    console.error(err);
    error(res, "Registration failed");
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return error(res, "User not found");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return error(res, "Wrong password");

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    success(res, "Login successful", { token });
  } catch (err) {
    console.error(err);
    error(res, "Login failed");
  }
};

// PROFILE
exports.profile = (req, res) => {
  success(res, "Profile accessed successfully", { userId: req.user.userId });
};
