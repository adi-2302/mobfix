const User = require("../models/user");
const bcrypt = require("bcrypt");

exports.register = async (req, res) => {
    try {
        console.log("Request body:", req.body);
        
        if (!req.body) {
            return res.status(400).json({ 
                message: "No data received",
                error: "Request body is undefined" 
            });
        }

        const { email, password, firstName, lastName } = req.body;

        // Check if required fields are present
        if (!email || !password || !firstName || !lastName) {
            return res.status(400).json({ 
                message: "All fields are required",
                received: req.body 
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        // Hash the password before creating user
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create new user with hashed password
        const user = new User({
            email,
            password: hashedPassword,
            firstName,
            lastName
        });

        await user.save();
        
        res.status(201).json({ 
            message: "User registered successfully",
            user: { 
                id: user._id, 
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName
            }
        });
        
    } catch (error) {
        console.error("Registration error:", error);
        res.status(500).json({ 
            message: "Error registering user",
            error: error.message 
        });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        // Compare passwords
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        res.json({ 
            message: "Login successful",
            user: { 
                id: user._id, 
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName
            }
        });
    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ message: "Error logging in", error: error.message });
    }
};