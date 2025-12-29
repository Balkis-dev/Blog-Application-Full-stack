const mongoose = require("mongoose");
const Joi = require("joi");
// const { post } = require("../routes/usersRoute");
// const{ User} = require("../models/User");
// const {Comments} = require("../models/Comments");


const PostSchema = new mongoose.Schema({
   title: {
    type:String,
    required:true,
    trim:true,
    min:2,
    max:200,
   },

   description: {
    type:String,
    required:true,
    trim:true,
    min:10,
   
   },

   user: {
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
  
   },
   category: {
    type:String,
    required:true,
   
   },
   image: {
    type:Object,
    default: {
        url :"",
        publicId : null,
    }
   },

   likes: [{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
  }],
   } , {
    timestamps: true,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}
});

// populate comment for this post
PostSchema.virtual("comments",{
    ref:"Comment",
    foreignField: "postId",
    localField: "_id"
 });

//post module
const Post = mongoose.model("Post" , PostSchema);

//validate create post

function validateCreatePost(obj) {
    const schema = Joi.object({
        title: Joi.string().min(2).max(200).required().messages({
            "string.empty": "Title is required",
            "string.min": "Title must be at least 2 characters",
            "string.max": "Title must be less than 200 characters"
        }),
        description: Joi.string().min(10).required().messages({
            "string.empty": "Description is required",
            "string.min": "Description must be at least 10 characters"
        }),
        category: Joi.string().required().messages({
            "string.empty": "Category is required"
        }),
    });
    return schema.validate(obj);
}
// //validate Update post
function validateUpdatePost(obj) {
    const schema = Joi.object({
        title: Joi.string().min(2).max(200),
        description: Joi.string().min(10),
        category: Joi.string(),
    });
    return schema.validate(obj);
}




module.exports = {
    Post,
    PostSchema,
    validateCreatePost,
    validateUpdatePost
}