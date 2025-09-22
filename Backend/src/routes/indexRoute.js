import express from 'express'
import authRoute from './authRoute.js'
import messageRoute from './messageRoute.js'

const router = express.Router()

router.use("/api/auth", authRoute)
router.use("/api/message", messageRoute)

export default router