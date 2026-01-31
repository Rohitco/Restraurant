import mongoose from "mongoose";    

export const dbconnection = () => {
    mongoose.connect(process.env.MONGODB_URI, {
        dbName: "restaurantDB",
    }).then(() => {
        console.log("Database connected successfully"); 
    }).catch((err) => {
        console.log("Database connection failed", err);
    });
}   