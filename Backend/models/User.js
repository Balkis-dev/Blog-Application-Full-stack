const mongoose = require('mongoose'); 
const Joi = require('joi');
const jwt = require("jsonwebtoken");
const PasswordComplexity = require("joi-password-complexity");
// user schema
const userSchema = new mongoose.Schema({ 
   username :{
        type : String,
        require: true,
        trim : true,
        min :5,
        max:100,

         },  
 email :{
        type : String,
        require: true,
        trim : true,
        min :5,
        max:100,
        unique:true,

         },  
 Password :{
        type : String,
        require: true,
        trim : true,
        min :8,
    

         },  
         profilePhoto:{
            type : Object,
            default:{ url :"https://cdn.pixabay.com/photo/2013/07/13/10/14/man-156836_1280.png" ,
                publicId: null,
            }
         },
         bio:{
            type:String
         }  ,
          isAdmin:{ 
            type : Boolean,
            default : false,

          } ,
          isAccountVerified:{
            type: Boolean,
            default:false,
          } ,
          
       } ,{
            timestamps: true,
            toJSON: {virtuals:true},
            toObject:{virtuals:true}
          } );

// populate posts that belongs to this user when he/she get his/her profile
userSchema.virtual("posts" ,{
  ref:"Post",
  foreignField: "user",
  localField: "_id",
});


  // generate auth token 
  userSchema.methods.generateAuthToken = function(){
           return jwt.sign( {id:this._id , isAdmin: this.isAdmin} , process.env.JWT_SECRET);   
  } 



        //   user module
        const User = mongoose.model("User" , userSchema);
       
        // validate register user
         function validateRegisterUser(obj) {
          const schema = Joi.object({
            username : Joi.string().trim().min(2).max(100).required(),
            email : Joi.string().trim().min(5).max(100).required().email(),
            Password : PasswordComplexity().required(),
          
          
          });
           return schema.validate(obj);
         }
        

//validate login user
  function validateLoginUser(obj) {
          const schema = Joi.object({
            email : Joi.string().trim().min(5).max(100).required().email(),
            // Password : Joi.string().trim().min(8).required(),
               Password : PasswordComplexity().required(),
          
          });
           return schema.validate(obj);
         }


//validate update user
  function validateUpdateUser(obj) {
          const schema = Joi.object({
            username : Joi.string().trim().min(5).max(100),
            password : PasswordComplexity(),
            bio : Joi.string(),
          
          });
           return schema.validate(obj);
         }

         
//validate Email
  function validateEmail(obj) {
          const schema = Joi.object({
            email : Joi.string().trim().min(5).max(100).required().email(),
          });
           return schema.validate(obj);
         }

         
//validate new password
  function validateNewPassword(obj) {
          const schema = Joi.object({
            Password : PasswordComplexity().required(),
             });
           return schema.validate(obj);
         }


module.exports= {
    User,
    validateRegisterUser,
    validateLoginUser,
    validateUpdateUser,
    validateEmail,
    validateNewPassword
}

