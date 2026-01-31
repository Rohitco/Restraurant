import mongoose from "mongoose";
import validator from "validator";
const revervationSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minLength: [3, "First name must be at least 2 characters long"],
      maxLength: [30, "First name must be at most 30 characters long"],
    },
    lastName: {
      type: String,
      required: true, 
        minLength: [3, "Last name must be at least 2 characters long"],
        maxLength: [30, "Last name must be at most 30 characters long"],
    },  
    email: {
      type: String,
      required: true, 
      validate: [validator.isEmail, "Please provide a valid email address"],
    },
    phone:{
        type: String,
      required: true, 
        minLength: [10, "Phone number must be at least 10 characters long"],
        maxLength: [15, "Phone number must be at most 15 characters long"],
    },
    time: {
      type: String,
      required: true,   
    },
    date:{
        type: String,
        required: true,
    },


    });
    export const Reservation = mongoose.model("Reservation", revervationSchema);