
import { Router } from "express"
import { courseModel, purchaseModel } from "../db.js";
export const courseRouter = Router();


courseRouter.post("/purchases",async(req,res)=>{
const userId = req.userId;
const {courseId} = req.body;

await purchaseModel.create({
    userId:userId,
    courseId:courseId
})
res.status(200).json({
    message:"Course purchased successfully"
})
})

courseRouter.get("/preview",async(req,res)=>{
   const courses =  await courseModel.find()
   res.json({
    courses:courses
   })

})

