import mongoose from "mongoose"

const connectDB = async() => {
    try {
        const conn = await mongoose.connect(`${process.env.MONGO_URI}`);
        console.log("MongoDB connected")
    } catch (err) {
        console.log(`Error: ${err.message}`.red.bold);
        process.exit();
    }
}


export default connectDB ;