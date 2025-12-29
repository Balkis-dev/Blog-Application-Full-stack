const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");
const {User , validateRegisterUser , validateLoginUser} = require("../models/User");
const crypto = require("crypto");
const { VerificationToken } = require("../models/VerificationToken");
const sendEmail = require("../utils/sendEmail");

/**---------------------------------------------------
 * @desc register new user
 * @router /api/auth/register
 * @method POST
 * @access public
------------------------------------------------------ */

// module.exports.registerUserCtrl = asyncHandler(async (req,res) =>{
//  //validation

//  const {error}  = validateRegisterUser( req.body);
//  if (error){
//     res.status(400).json({ message:error.details[0].message});
//  }
//  //is user already exists

//  let user = await User.findOne({email:req.body.email});
//  if (user) {
//     return res.status(400).json({message : "user is already exists"} )

//  }

// console.log("Password received:", req.body.Password);

//  //hash the password
//   const salt = await bcrypt.genSalt(10);
//   const hashedPassword = await bcrypt.hash(req.body.Password, salt);
  
//    //new user & save to DB
//   user = new User({
//     username:req.body.username,
//     email: req.body.email,
//     Password: hashedPassword,
//   })
// await user.save();


// // @TODO -sending email (verify account )
// // 1- creating new verification & save it to DB

// const verificationToken = new VerificationToken({
//    userId : user._id,
//    token:crypto.randomBytes(32).toString("hex"),
// });
// await verificationToken.save();

// //2- making the link
//  const link = `http://localhost:5000/api/auth/users/${user._id}/verify/${verificationToken.token}`;
// //3- putting the link into an html template
// const htmlTemplate = `
//     <div>
//     <p> Click on the link to verify your email < /p>
//    <a href="${link}" > Verify </a>  
//     </div>
//    `
// //4-send email to user
// await sendEmail(user.email, "Verify your Email",htmlTemplate);

//  //send a response to the client

// res.status(201).json({message : "we sen you an email, please verify your email address"});




// });


module.exports.registerUserCtrl = asyncHandler(async (req, res) => {
  // 1- validation
  const { error } = validateRegisterUser(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  // 2- check if user already exists
  let user = await User.findOne({ email: req.body.email });
  if (user) return res.status(400).json({ message: "User already exists" });

  // 3- hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(req.body.Password, salt);

  // 4- create new user
  user = new User({
    username: req.body.username,
    email: req.body.email,
    Password: hashedPassword,
  });
  await user.save();

  // 5- create verification token & save
  const verificationToken = new VerificationToken({
    userId: user._id,
    token: crypto.randomBytes(32).toString("hex"),
  });
  await verificationToken.save();

  // 6- build verification link
  const link = `${process.env.CLINT_DOMAIN}/api/auth/users/${user._id}/verify/${verificationToken.token}`;
  console.log("Verification Link:", link);

  // 7- create HTML template
  const htmlTemplate = `
    <div>
      <p>Click the link below to verify your email:</p>
      <a href="${link}">Verify Email</a>
    </div>
  `;

  // 8- send email
  await sendEmail(user.email, "Verify your Email", htmlTemplate);

  // 9- send response
  res.status(201).json({ message: "Verification email sent. Please check your inbox." });
});




/**---------------------------------------------------
 * @desc login new user
 * @router /api/auth/login
 * @method POST
 * @access public
------------------------------------------------------ */
module.exports.loginUserCtrl= asyncHandler(async(req,res)=> {

 
 // 1- validation
 const {error}  = validateLoginUser( req.body);
 if (error){
    res.status(400).json({ message:error.details[0].message});
 }

//2- is user exists 
const user = await User.findOne({email:req.body.email});
if (!user){
   return res.status(400).json({message:"invalid email or password"});
}

//3-check the password
 
const isPasswordMatch = await bcrypt.compare(req.body.Password,user.Password);
if(!isPasswordMatch){
   return res.status(400).json({message : "invalid email or password"});
}

// @TODO -sending email (verify account if not verified)
   if(!user.isAccountVerified) {
     let verificationToken = await VerificationToken.findOne({
      userId:user._id,
     });
     if(!verificationToken) {
      verificationToken = new VerificationToken({
         userId:user._id,
         token: crypto.randomBytes(32).toString("hex"),
      });
      await verificationToken.save();
     }
 
       // build verification link
  const link = `${process.env.CLINT_DOMAIN}/api/auth/users/${user._id}/verify/${verificationToken.token}`;
  console.log("Verification Link:", link);

  //   create HTML template
  const htmlTemplate = `
    <div>
      <p>Click the link below to verify your email:</p>
      <a href="${link}">Verify Email</a>
    </div>
  `;

  //  send email
  await sendEmail(user.email, "Verify your Email", htmlTemplate);


   return   res.status(400)
      .json({message : "we sen you an email, please verify your email address"});
   }
  
// 4-generate token(jwt)
const token = user.generateAuthToken();



//5-response to the client
res.status(200).json({
_id: user._id,
isAdmin:user.isAdmin,
profilePhoto : user.profilePhoto,
token,
username:user.username,

  });

});



/**---------------------------------------------------
 * @desc verify user account  
 * @router /api/auth/:userId/verify/:token
 * @method GET
 * @access public
------------------------------------------------------ */
// module.exports.verifyUserAccountCtrl = asyncHandler(async(req,res)=> {
// //   const user = await User.findById(req.params.userId);
// //   if(!user){
// //    return res.status(400).json({message:"invalid link"});
// //   }

// //   const verificationToken = await verificationToken.findOne({
// //    user:user._id,
// //    token:req.params.token,
// //   });
// //   if(!verificationToken){
// //    return res.status(400).json({message:"invalid link"});
// //   }
// //   user.isAccountVerified = true;
// //   await user.save();

// //   await verificationToken.remove();

// //   res.status(200).json({message:"Your account verified"})


// try {
//     const { userId, token } = req.params;

//     const decoded = jwt.verify(
//       token,
//       process.env.EMAIL_VERIFICATION_SECRET
//     );

//     if (decoded.id !== userId) {
//       return res.status(400).json({ message: "Invalid token" });
//     }

//     const user = await User.findById(userId);
//     user.isVerified = true;
//     await user.save();

//     res.json({ message: "Account verified ✅" });

//   } catch (error) {
//     res.status(400).json({ message: "Invalid or expired link" });
//   }


// });




/**---------------------------------------------------
 * @desc verify user account
 * @router /api/auth/users/:userId/verify/:token
 * @method GET
 * @access public
------------------------------------------------------ */
module.exports.verifyUserAccountCtrl = asyncHandler(async (req, res) => {
  const { userId, token } = req.params;

  // 1- find token in DB
  const verificationToken = await VerificationToken.findOne({ userId, token });
  if (!verificationToken) return res.status(400).json({ message: "Invalid or expired link" });

  // 2- verify user
  const user = await User.findById(userId);
  if (!user) return res.status(400).json({ message: "Invalid link" });

  user.isAccountVerified = true;
  await user.save();

  // 3- delete token after verification
//   await verificationToken.deleteOne();

////////

     

////////

  res.status(200).json({ message: "Account verified ✅" });
  // build verification link
  const link = `http://localhost:5000/api/auth/users/${user._id}/verify/${verificationToken.token}`;
  console.log("Verification Link:", link);

  //   create HTML template
  const htmlTemplate = `
    <div>
      <p>Click the link below to verify your email:</p>
      <a href="${link}">Verify Email</a>
    </div>
  `;

  //  send email
  await sendEmail(user.email, "Verify your Email", htmlTemplate);




});


