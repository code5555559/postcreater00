import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { username, email, password ,role} = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const userRole = role === 'admin' ? 'admin' : 'user';

        const newUser = new User({
            username,
            email,
            password: hashedPassword,
            role: userRole
        });

        await newUser.save();

        res.status(201).json({ message: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ message: "Registration failed", error: error.message });
    }       
};

// login controller

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { userId: user._id, role: user.role },
            'secret',
            { expiresIn: "1d" }
        );

        res.status(200).json({ token });
    } catch (error) {
        res.status(500).json({ message: "Login failed", error: error.message });
    }   
};

