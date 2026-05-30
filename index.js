import express from "express";
import mongoose from "mongoose";
import { userRouter } from "./routes/user.js";
import { courseRouter } from "./routes/course.js";
import { adminRouter } from "./routes/admin.js";
import { userModel,adminModel,purchaseModel,courseModel } from "./db.js";
import 'dotenv/config'
const app = express();
const PORT = 3000;
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use("/user",userRouter);
app.use("/course",courseRouter);
app.use("/admin",adminRouter)

// createUserRoutes(app);
// createCourseRoutes(app);


app.listen(PORT,async(req,res)=>{
    await mongoose.connect("mongodb+srv://Hardik:0fVvN5dW9HIfTw91@cluster0.qvbuwmu.mongodb.net/",{
    dbName:"course-app"
})
    console.log(`Server lsitening at port ${PORT}`)
})