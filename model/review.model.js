const mongoose=require("mongoose")

const reviewSchema=mongoose.Schema({
    user:{
        type:mongoose.Schema.ObjectId,
        ref:"User",
        required:true
    },
    book:{
        type:mongoose.Schema.ObjectId,
        ref:"Book",
        required:true
    },
    rating:{
        type:Number,
        min:1,
        max:5,
        required:true,
    },
    comment:{
        type:String
    }
})

const Review=mongoose.model("Review",reviewSchema)

module.exports = Review;