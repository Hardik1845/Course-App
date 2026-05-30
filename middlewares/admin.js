import jwt from "jsonwebtoken";
import {ADMIN_SECRET} from "../config.js";
export  function adminMiddleware (req,res,next){
    const token = req.headers.token;
   const response = jwt.verify(token, ADMIN_SECRET);
   if(response){
    req.adminId = response.id
   }else{
    res.staus(403).json({
        message:"You are not signed in "
    })
   }
next()
}