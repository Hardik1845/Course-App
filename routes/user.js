
import { Router } from "express"
import jwt from "jsonwebtoken"
import { purchaseModel, userModel } from "../db.js";
import { USER_SECRET } from "../config.js";
import { userMiddleware } from "../middlewares/user.js";


export const userRouter = Router();

    userRouter.post("/signup",async (req,res)=>{
        
        const{name,email,password}= req.body;
        console.log(req.body);
       const user =  await userModel.create({
            email:email,
            password:password,
            admin:name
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
        "message":"Purchases data"
    })
}

    

})


