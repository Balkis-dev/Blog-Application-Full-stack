const mongoose = require("mongoose");
const Joi = require("joi");

// comment Schema

const CommentsSchema = new mongoose.Schema({
    postId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Post",
        required: true,
    },
     user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true,
    },
     text:{
        type:String,
        required: true,
    },
      username:{
        type:String,
        required: true,
    },
    


}, {timestamps:true ,
    toJSON:{virtuals:true},
    toObject:{virtuals:true}

});




// Comments model
const Comment = mongoose.model("Comment" , CommentsSchema);

// validate create comment

 function  validateCreateComment(obj) {
    const schema =Joi.object({
        postId:Joi.string().hex().length(24).required(),
        text:Joi.string().trim().required(),
    })
    return schema.validate(obj);
}

// validate update comment

 function  validateUpdateComment(obj) {
    const schema =Joi.object({
        text:Joi.string().trim().required(),
    })
    return schema.validate(obj);
}
module.exports= {
    Comment,
    validateCreateComment,
    validateUpdateComment
}