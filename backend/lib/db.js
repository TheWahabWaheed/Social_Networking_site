import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB=async()=>{
    try {
        const connectionInstance=await mongoose.connect(`${process.env.MONGO_DB_URI}/${process.env.DATABASE_NAME}`)
        .then(()=>{
            console.log("Database Connect Successfully!!!")
        })
        .catch((error)=>{
            console.log("Error connecting database....",error)
        })
    } catch (error) {
        console.log("Error connecting database....",error)
    }
}