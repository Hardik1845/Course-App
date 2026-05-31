import { Router } from "express";
import { adminModel } from "../db.js";
import { courseModel } from "../db.js";
import { ADMIN_SECRET } from "../config.js";
import { adminMiddleware } from "../middlewares/admin.js";

import jwt from "jsonwebtoken"
export const adminRouter = Router();
 adminRouter.post("/signup",async(req,res)=>{
       const{name,email,password}= req.body;
              console.log(req.body);
             const admin =  await adminModel.create({
                  email:email,
                  password:password,
                  adminName:name
              })
      
      
              console.log(admin);
             
              res.status(200).json({
                  message:"Admin created successfully"
              })

})
adminRouter.post("/signin",async(req,res)=>{
   const{email,password} = req.body;
       const admin = await adminModel.findOne({
           email:email,
           password:password
       })
       if(admin){
               const token = jwt.sign({
               id:admin._id
   
           },ADMIN_SECRET)
           res.status(200).json({
            message:"Valid admin, Access granted",
               token:token
           })
           }
           else{
               res.status(403).json({
                   message:"Not a valid admin"
               })
           }

})

adminRouter.post("/course",adminMiddleware,async(req,res)=>{
    const adminId = req.adminId;
    const{title,description,price,imageURL} = req.body;
    console.log(req.body);
    const course = await courseModel.create(
        {
        title:title,
        description:description,
        price:price,
        imageURL:imageURL,
        creatorID:adminId

    })

    res.json({
        message:"Course created successfully " ,
      courseId: course._id,
      creatorId:adminId
       })

})
adminRouter.put("/course",adminMiddleware,async(req,res)=>{
    const adminId = req.adminId;
    const{title,description,imageURL,price,courseId} = req.body;
    await courseModel.updateOne({
        _id:courseId
    },{
         title:title,
        description:description,
        price:price,
        imageURL:imageURL,
        courseId:courseId,
       
        
    })
    res.json({
        "message":"Sign in route "    })

})

adminRouter.get("/bulk",adminMiddleware,async(req,res)=>{
    const adminId = req.adminId;
    console.log(adminId)
    const courses = await courseModel.find({
        creatorID:adminId
    })
    res.json({
        "message":"List of your courses " ,
    data: courses  })

})