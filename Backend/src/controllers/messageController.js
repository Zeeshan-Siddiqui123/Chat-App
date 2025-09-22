import Message from "../models/Message.js"
import User from "../models/User.js"

const messageController = {}

messageController.getUsersForSidebar = async (req, res) => {
    try {
        const loggerInUsers = req.user._id
        const filteredUsers = await User.find({ _id: { $ne: loggerInUsers } }).select("-password")
        res.status(200).json(filteredUsers)
    } catch (error) {
        console.error("Error in getUsersForSidebar:", error.message)
        res.status(500).json({ error: "Internal Server Error" })
    }
}

messageController.getMessages = async (req, res) => {
    try {
        const { id: userToChatId } = req.params
        const myId = req.user._id
        const Messages = await Message.find({
            $or: [
                { senderId: myId, recieverId: userToChatId },
                { senderId: userToChatId, recieverId: myId },
            ]
        })
        res.status(200).json(Messages)
    } catch (error) {
        console.error("Error in getMessage controler:", error.message)
        res.status(500).json({ error: "Internal Server Error" })
    }
}

messageController.sendMessages = async (req, res) => {
    try {
        const {text, image} = req.body
        const { id: recieverId } = req.params
        const senderId = req.user._id
        let imageUrl
        if(image) {
            const upload = await cloudinary.uploader.upload(image)
            imageUrl = upload.secure_url
        }

        const newMessage = new Message({
            senderId,
            recieverId,
            text,
            image: imageUrl
        })
        await newMessage.save()
        res.status(201).json(newMessage)
    } catch (error) {
        console.error("Error in sendMessage controler:", error.message)
        res.status(500).json({ error: "Internal Server Error" })
    }
}

export default messageController