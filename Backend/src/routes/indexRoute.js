import express from 'express'
import authRoute from './authRoute.js'

const router = express.Router()

router.use("/api/auth", authRoute)

export default router