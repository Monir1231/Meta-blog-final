import mongoose from "mongoose";
import 'dotenv/config'

const ConnectDb = async (req,res)=>{
 try {
    await mongoose.connect(process.env.MONGODB_URL );
    console.log("Database connect succedful")
 } catch (error) {
    console.error("Failed to connect db",error)
    process.exit(1)
 }
}

export default ConnectDb