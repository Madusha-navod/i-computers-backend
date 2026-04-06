import express from 'express'
import mongoose from 'mongoose';
import studentRouter from "./routers/studentRouter.js";
import userRouter from './routers/userRouter.js';
import productRouter from './routers/productRouter.js';
import authenticate from './middlewares/authenticate.js';
// Temporarily set DNS servers to avoid potential issues with MongoDB Atlas connectivity
import dns from "node:dns";



dns.setServers(["1.1.1.1", "8.8.8.8"]);

const mongoDBURI = "mongodb+srv://admin:1234@cluster0.h5kfwm5.mongodb.net/dev?appName=Cluster0"

mongoose.connect(mongoDBURI).then(
    ()=>{
        console.log("Connected to MongoDB successfully")
    }
    )


const app = express()

app.use(express.json())

app.use(authenticate)

app.use("/students", studentRouter)
app.use("/users", userRouter)
app.use("/products", productRouter)

app.listen(3000, () => {
    console.log("Server Started Successfully")
    console.log("Server Connected to Port 3000")
})