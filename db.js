import mongoose from "mongoose";
import { Schema } from "mongoose";
const ObjectId = mongoose.Types.ObjectId

const UserSchema  = new Schema ({
   email:{type:String, unique:true},
   password:String,
   username:String

})

const CourseSchema = new Schema({
    title:String,
    description:String,
    price:Number,
    imageURL:String,
    creatorID:ObjectId

})

const AdminSchema = new Schema({
email:{type:String,unique:true},
password:String,
adminName:String
})

const PurchaseSchema = new Schema ({
userId:ObjectId,
courseId:ObjectId
})

export const userModel = mongoose.model("user",UserSchema)
export const courseModel = mongoose.model("course",CourseSchema)
export const adminModel = mongoose.model("admin",AdminSchema)
export const purchaseModel = mongoose.model("purchase",PurchaseSchema)