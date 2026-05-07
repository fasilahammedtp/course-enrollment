import mongoose from "mongoose";

const courseSchema=new mongoose.Schema(
    {
        title:{
            type:String,
            required:true,
        },
        maxSeats:{
            type:Number,
            required:true,
        },
        enrolledCount:{
            type:Number,
            default:0,
        },
    },
    {
        timestamps:true,
    }
);

const Course=mongoose.model("Course",courseSchema);

export default Course;