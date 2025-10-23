const asyncHandler = require('express-async-handler');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

/**
 * Register a new user
 * @route POST /api/users/register
 * @access Public
 */
const registerUser = asyncHandler(async (req, res) => {
    const { username, email, password, role = 'user' } = req.body;

    console.log("i am here")

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        res.status(400);
        throw new Error("User with this email already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newUser = new User({
        username,
        email,
        password: hashedPassword,
        role
    });

    // Save user to database
    await newUser.save();

    res.status(201).json({
        _id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role
    });
});

/**
 * Authenticate user login
 * @route POST /api/users/login
 * @access Public
 */
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    console.log("i am here", email, password)

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
        res.status(401);
        throw new Error("Invalid email or password");
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        res.status(401);
        throw new Error("Invalid email or password");
    }

    res.status(200).json({
        _id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
    });
});

/**
 * Get current user details
 * @route GET /api/users/current
 * @access Private (to be implemented)
 */
const getCurrentUser = asyncHandler(async (req, res) => {
    // This is a placeholder. In a real app, you'd get the user from the authenticated request
    res.status(200).json({ message: 'Current user details not implemented' });
});

module.exports = {
    registerUser,
    loginUser,
    getCurrentUser
};