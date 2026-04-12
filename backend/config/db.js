import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://server_db_user:server-db-user-save@cluster0.peksomv.mongodb.net/react-app').then(() =>{
        console.log('DB connected')
    })
}

