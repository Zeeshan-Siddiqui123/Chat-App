import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export const protectedRoute = async (req, res, next) => {
    try {
        const token = req.cookies.token
        if(!token) {
            return res.status(401).json({message: "Login First"})
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        if(!decoded) {
            return res.status(401).json({message: "Unauthorized Login Attempt"})
        }
        const user = await User.findById(decoded.id).select("-password")
        if (!user) {
            return res.status(404).json({message: "User Not Found"})
        }
        req.user = user
        next()
    } catch (error) {
        console.error("Error in Authentication Middleware:", error);
        return res.status(500).json({ message: "Server Error" });
    }
}