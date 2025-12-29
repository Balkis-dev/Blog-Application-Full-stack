const mongoose = require("mongoose");
const Joi = require("joi");

// comment Schema

const VerificationTokenSchema = new mongoose.Schema({
   
     userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true,
    },
     token:{
        type:String,
        required: true,
    },
     
}, {timestamps:true ,
});




// verification token  model
const VerificationToken = mongoose.model("verificationToken" , VerificationTokenSchema);



module.exports= {
     VerificationToken
}