const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");
const {User , validateEmail , validateNewPassword} = require("../models/User");
const crypto = require("crypto");
const { VerificationToken } = require("../models/VerificationToken");
const sendEmail = require("../utils/sendEmail");

/**---------------------------------------------------
 * @desc send Reset Password link
 * @router /api/password/reset-password-link
 * @method POST
 * @access public
------------------------------------------------------ */
module.exports.sendResetPasswordLinkCtrl = asyncHandler(async(req,res) => { 
   //1- validation
   const {error } = validateEmail(req.body);
   if(error) {
    return res.status(400).json({message: error.details[0].message});
   }
   
   //2-get the user from db
   const user = await User.findOne({email: req.body.email });
   //3-
   if(!user) {
    return res.status(404).json({message: "User with given email dose not exist!"});
    }

   //3- creating verificationToken
   let verificationToken = await VerificationToken.findOne({userId:user._id });
    if(!verificationToken) {
         verificationToken = new VerificationToken({ 

                userId:user._id,
        token: crypto.randomBytes(32).toString("hex"),
        });
        await verificationToken.save();
    }
   //4-creating link
  const link =`${process.env.CLINT_DOMAIN}/reset-password/${user._id}/${verificationToken.token}`;

//-5 creating html template 
   const htmlTemplate = `<a href="${link}">Click here to reset your password</a>`;
  //6- sending email 
    await sendEmail(user.email,"Reset Password", htmlTemplate);
    //7- send response to the clint
    res.status(200).json({
        message:"Password reset link sent to your email, please check your inbox"
    })
 });


/**---------------------------------------------------
 * @desc get Reset Password link
 * @router /api/password/reset-password/:userId/:token
 * @method get
 * @access public
------------------------------------------------------ */

module.exports.getResetPasswordLinkCtrl = asyncHandler(async(req,res) => {
////
 const { userId, token } = req.params;
  const user = await User.findById(userId);
 ///// 
  if(!user) {
        return res.status(400).json({message : "invalid link"});
     }
         const verificationToken = await VerificationToken.findOne({
        userId:user._id,
        token ,
        //:req.params.token,
     });
     if(!verificationToken) { 
        return res.status(400).json({ message:"invalid link or expired link" });
     }

     res.status(200).json({message:"valid url"});
})


/**---------------------------------------------------
 * @desc  Reset Password
 * @router /api/password/reset-password/:userId/:token
 * @method POST
 * @access public
------------------------------------------------------ */
module.exports.resetPasswordCtrl = asyncHandler(async(req,res) => {
    
    console.log("Req.body:", req.body);
console.log("Params:", req.params);

    //1- validation
   const {error } = validateNewPassword(req.body);
   if(error) {
    return res.status(400).json({message: error.details[0].message});
   }
   
   //2-get the user from db

 const user = await User.findById(req.params.userId);
   //3-
   if(!user) {
    return res.status(404).json({message: "invalid link"});
    }
   
    const verificationToken = await VerificationToken.findOne({
        userId:user._id,
        token: req.params.token,
     })
     if(!verificationToken) {
    return res.status(404).json({message: "invalid link"});
    }
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.Password,salt);
   
    user.Password = hashedPassword;   
    user.isAccountVerified = true;

    
     await user.save();
     await verificationToken.deleteOne();

    res.status(200).json({ message:"Password reset successfully , please login"})
        
})