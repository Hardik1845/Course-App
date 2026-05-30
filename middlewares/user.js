import jwt from "jsonwebtoken";
import {USER_SECRET} from "../config.js";
export  function userMiddleware (req,res,next){
    const token = req.headers.token;
   const response = jwt.verify(token, USER_SECRET);
   if(response){
    req.userId = response.id
   }else{
    res.staus(403).json({
        message:"You are not signed in "
    })
   }
next()
}