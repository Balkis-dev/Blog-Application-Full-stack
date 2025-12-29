const asyncHandler = require("express-async-handler");
const {User, validateUpdateUser}  =require("../models/User");
const bcrypt = require("bcryptjs");
const path = require("path");
const fs = require("fs");
const {cloudinaryUploadImage,cloudinaryRemoveImage, cloudinaryRemoveMultipleImage} = require("../utils/cloudinary")
const {Comment} = require("../models/Comments");
const {Post} = require("../models/Post");

/**---------------------------------------------------
 * @desc Get all users profile
 * @router /api/users/profile
 * @method GET
 * @access Private (only admen)
------------------------------------------------------ */

module.exports.getAllUsersCtrl = asyncHandler(async  (req,res) =>{
   
    const users = await User.find().select("-password").populate("posts");
    res.status(200).json(users);

});



/**---------------------------------------------------
 * @desc Get one user profile
 * @router /api/users/profile/:id
 * @method GET
 * @access public
------------------------------------------------------ */

module.exports.getOneUserProfileCtrl = asyncHandler(async  (req,res) =>{
   
    const user = await User.findById(req.params.id).select("-password").populate("posts");
    if(!user){
        return res.status(404).json({message : "user not found"});
    }
    res.status(200).json(user) ;
});

/**---------------------------------------------------
 * @desc Update User profile
 * @router /api/users/profile/id
 * @method PUT
 * @access privet (only user himself)
------------------------------------------------------ */
module.exports.updateUserProfileCtrl = asyncHandler(async(req,res)=>{
     const{error}= validateUpdateUser(req.body);
     if(error){
        return res.status(400).json({message : error.details[0].message});
     }
     if(req.body.password ){
       const salt = await bcrypt.genSalt(10);
       req.body.password = await bcrypt.hash(req.body.password , salt);
     }

     const updateUser = await User.findByIdAndUpdate(req.params.id , {
        $set: {
            username: req.body.username,
            password: req.body.password,
            bio:req.body.bio
        }
     },{new:true}).select("-password")
     .populate("posts");
     res.status(200).json(updateUser);
 });

/**---------------------------------------------------
 * @desc Get one user profile
 * @router /api/users/profile/id
 * @method GET
 * @access public
------------------------------------------------------ */
module.exports.getAllUsersCountCtrl = asyncHandler(async  (req,res) =>{
   
    const counts = await User.countDocuments();
    res.status(200).json(counts);

});





/**---------------------------------------------------
 * @desc profile photo upload
 * @router /api/users/profile/profile-photo-upload
 * @method post
 * @access private (only logged in user)
------------------------------------------------------ */
 module.exports.profilePhotoUploadCtrl = asyncHandler(async(req,res) => {
   //1- validation
    if(!req.file){
    return res.status(400).json({ message : "no file provided"});
   }
   // 2- get the path to the image
   const imagePath = path.join(__dirname,`../images/${req.file.filename}`); 

   // 3- upload to cloudinary
   const result = await cloudinaryUploadImage(imagePath);
   console.log(result);
   // 4-get the user from DB     
   const user = await User.findById(req.user.id);

   // 5- delete the old profile if exist
    if(user.profilePhoto.publicId !== null){
     await cloudinaryRemoveImage(user.profilePhoto.publicId);
    }

   // 6 - change the profilePhoto filed in the DB
   user.profilePhoto = {
    url:result.secure_url,
    publicId: result.public_id,
   }
    await user.save();
   // 7- send response to the client

    res.status(200).json({
        message: "your profile photo has been uploaded successfully",
        profilePhoto: {
            url:result.secure_url,
            publicId: result.public_id
        }

     });
   
    // 8- remove image from the server
      fs.unlinkSync(imagePath);
  
 });

/**---------------------------------------------------
 * @desc Delete user profile (Account)
 * @router /api/users/profile/:id
 * @method DELETE
 * @access private (only admin or user himself)
------------------------------------------------------ */

module.exports.delateUserProfileCtrl = asyncHandler(async (req, res) => {

  // 0️⃣ check permission
  if (!req.user.isAdmin && req.user.id !== req.params.id) {
    return res.status(403).json({ message: "Access denied" });
  }

  // 1️⃣ get user
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // 2️⃣ get all posts of this user
  const posts = await Post.find({ user: user._id });

  // 3️⃣ collect post images publicIds
  const publicIds = posts
    .map(post => post.image?.publicId)
    .filter(id => id); // remove nulls

  // 4️⃣ delete post images from cloudinary
  if (publicIds.length > 0) {
    await cloudinaryRemoveMultipleImage(publicIds);
  }

  // 5️⃣ delete profile photo
  if (user.profilePhoto?.publicId) {
    await cloudinaryRemoveImage(user.profilePhoto.publicId);
  }

  // 6️⃣ delete posts & comments
  await Post.deleteMany({ user: user._id });
  await Comment.deleteMany({ user: user._id });

  // 7️⃣ delete user
  await User.findByIdAndDelete(req.params.id);

  // 8️⃣ response
  res.status(200).json({ message: "Your account has been deleted successfully" });
});
