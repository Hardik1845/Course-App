
import { Router } from "express"
import jwt from "jsonwebtoken"
import { purchaseModel, userModel } from "../db.js";
import { USER_SECRET } from "../config.js";
import { userMiddleware } from "../middlewares/user.js";
import {z} from "zod";


export const userRouter = Router();

    userRouter.post("/signup",async (req,res)=>{

        const passwordSchema = z.string()
    .min(6, { message: "Password must be at least 6 characters long" })
    .max(12, { message: "Password cannot exceed 12 characters" })
    .regex(/[A-Z]/, { message: "Password must contain at least one uppercase letter" })
    .regex(/[a-z]/, { message: "Password must contain at least one lowercase letter" })
    .regex(/\d/, { message: "Password must contain at least one number" })
    .regex(/[\W_]/, { message: "Password must contain at least one special character" });
        const requiredBody =z.object({
            email:z.string().max(50).email(),
            password:passwordSchema,
            name:z.string().min(3).max(50)
        })
        const safelyParsed = requiredBody.safeParse(req.body);
      
        if(!safelyParsed.success){
              const issues = [];
        const errorIssues = safelyParsed.error.issues
        for(let i=0;i<errorIssues.length;i++){
            issues.push({message:safelyParsed.error.issues[i].message})

        }
       
            return res.json({
                message:"Data sent not in correct format ",
               error:issues
            })
        }
        const{name,email,password}= req.body;
        console.log(req.body);
       const user =  await userModel.create({
            email:email,
            password:password,
            username:name
        })


        console.log(user);
       
        res.status(200).json({
            message:"User created successfully"
        })

        

})
userRouter.post("/signin",async(req,res)=>{
    const{email,password} = req.body;
    const user = await userModel.findOne({
        email:email,
        password:password
    })
    if(user){
            const token = jwt.sign({
            id:user._id

        },USER_SECRET)
        res.status(200).json({
            message:"Valid user",
            token:token
        })
        }
        else{
            res.status(403).json({
                message:"Not a valid user"
            })
        }

    

})


userRouter.get("/purchases",userMiddleware,async(req,res)=>{
    const userId = req.userId;
const response = await purchaseModel.find({
    _id:userId
});
console.log(response);
if(response.length==0){
    return res.json({
        message:"No purchases made"
    })
}else{
    res.json({
        "message":"Purchases data",
        purchases:response
    })
}

    

})


