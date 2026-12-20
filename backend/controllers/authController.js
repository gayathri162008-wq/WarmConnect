const User = require("../models/User");
const jwt = require("jsonwebtoken");

// REGISTER USER
const registerUser = async (req, res) => {
    try {
        const { name, email, password, role, phone, location } = req.body;

        if (!name || !email || !password || !role || !phone || !location) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        if (!["donor", "ngo", "volunteer"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid user role"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        const user = new User({
            name,
            email,
            password,
            role,
            phone,
            location
        });

        await user.save();

        res.status(201).json({
            success: true,
            message: "Registration successful",
            data: {
                userId: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Registration Error:", error);

        res.status(500).json({
            success: false,
            message: "Registration failed"
        });
    }
};


// LOGIN USER
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            data: {
                userId: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        res.status(500).json({
            success: false,
            message: "Login failed"
        });
    }
};


// GET REGISTERED VOLUNTEERS (NGO ONLY)
const getVolunteers = async (req, res) => {
    try {
        const volunteers = await User.find({
            role: "volunteer"
        })
            .select("name email phone location")
            .sort({ name: 1 });

        res.status(200).json({
            success: true,
            count: volunteers.length,
            data: volunteers
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// EXPORT FUNCTIONS
module.exports = {
    registerUser,
    loginUser,
    getVolunteers
};