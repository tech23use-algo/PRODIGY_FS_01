const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {

    try {

        const { fullName, password } = req.body;
        const email = req.body.email?.trim().toLowerCase();

        console.log(fullName);
        console.log(email);

        if (!fullName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields.'
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: 'Email is already registered.'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            fullName,
            email,
            password: hashedPassword
        })

        await newUser.save();

        return res.status(201).json({
            success: true,
            message: 'User registered successfully!'
        });
    }

    catch (error) {
        console.error('Registration error:', error);

        return res.status(500).json({
            success: false,
            message: 'Server error during registration.'
        });
    }
};

const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        const normalizedEmail = email?.trim().toLowerCase();


        if (!normalizedEmail || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide email and password.'
            });
        }

        const user = await User.findOne({ email: normalizedEmail });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password.'
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000
        });

        return res.status(200).json({
            success: true,
            message: 'Login successful!',
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    }

    catch (error) {

        console.error('Login error:', error);

        return res.status(500).json({
            success: false,
            message: 'Server error during login.'
        });

    }

};

const getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.userId).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found.'
            });
        }

        return res.status(200).json({
            success: true,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    }

    catch (error) {

        console.error('Profile error:', error);

        return res.status(500).json({
            success: false,
            message: 'Server error while fetching profile.'
        });

    }

};

const logoutUser = (req, res) => {

    res.clearCookie('token', {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    });

    return res.status(200).json({
        success: true,
        message: 'Logged out successfully!'
    });

};

module.exports = { registerUser, loginUser, getProfile, logoutUser };