import express from "express";
import indexRoute from './routes/indexRoute.js'
import dotenv from 'dotenv' 
import { connectDB } from "./config/db.js";

dotenv.config()
const app = express();
app.use(express.json())
const PORT = process.env.PORT

app.get("/", (req, res) => {
    res.send("Hello World");
});

app.use("/", indexRoute)

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    connectDB()
});
