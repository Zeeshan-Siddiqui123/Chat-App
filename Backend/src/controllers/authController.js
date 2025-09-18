import User from "../models/User.js"
import bcrypt from 'bcryptjs'
// import { generateToken } from "../utils/token.js";
const authController = {}

authController.signupPost = async (req, res) => {
    const { fullName, email, password } = req.body;
    try {
        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be atleast 6 characters" })
        }
        const existinguser = await User.findOne({ email })
        if (existinguser) {
            return res.status(400).json({ message: "This email is already registered" })
        }

        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        await User.create({ fullName, email, password: hash })
        return res.status(200).json({ message: "Account created successfully" });
    } catch (error) {
        console.error("Error creating user:", error);
        return res.status(500).json({ message: "Server Error" });
    }
}

authController.loginPost = async (req, res) => {
    res.send("Hello World")
}

authController.logoutPost = async (req, res) => {
    res.send("Hello World")
}


export default authController