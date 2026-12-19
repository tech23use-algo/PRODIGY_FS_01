const User = require('../models/User');
const bcrypt = require('bcryptjs');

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

module.exports = { registerUser };