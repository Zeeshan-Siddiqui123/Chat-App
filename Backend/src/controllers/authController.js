import User from "../models/User.js"
import bcrypt from 'bcryptjs'
import { generateToken } from "../utils/token.js";
import cloudinary from "../lib/cloudinary.js";
const authController = {}

authController.signupPost = async (req, res) => {
    const { fullName, email, password } = req.body;
    try {
        if (!fullName || !email || !password) {
            return res.status(400).json({ message: "All field are required" })
        }

        const existinguser = await User.findOne({ email })
        if (existinguser) {
            return res.status(400).json({ message: "This email is already registered" })
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be atleast 6 characters" })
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

authController.getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
        res.json(users)
    } catch (error) {
        return res.status(500).json({ message: "Error fetching users", error });
    }
}

authController.loginPost = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "Invalid Credentials" })
        }
        const isPasswordCorrect = await bcrypt.compare(password, user.password)
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Email or Password Incorrect" })
        }
        const token = generateToken(user)
        res.cookie("token", token)
        res.status(200).json({ message: "Login successfully", token })
    } catch (error) {
        console.error("Error Login user:", error);
        return res.status(500).json({ message: "Server Error" });
    }
}

authController.logoutPost = async (req, res) => {
    try {
        res.cookie("token", "", { maxAge: 0 })
        res.status(200).json({ message: "Logout successfully" })
    } catch (error) {
        console.error("Error Logout user:", error);
        return res.status(500).json({ message: "Server Error" });
    }
}

authController.updateProfile = async (req, res) => {
    try {
        const { profilePic } = req.body
        const id = req.user._id
        
        if (!profilePic) {
            return res.status(400).json({ message: "Profile Pic is required" })
        }
        const uploadResponse = await cloudinary.uploader.upload(profilePic)
        const updatedUser = await User.findByIdAndUpdate(id, { profilePic: uploadResponse.secure_url }, { new: true })

        res.status(200).json(updatedUser)
    } catch (error) {
        console.error("Error Updating Profile:", error)
        res.status(500).json({message: "Interval Server Error"})
    }
}

export default authController