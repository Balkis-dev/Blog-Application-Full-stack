const asyncHandler = require("express-async-handler");
const {Comment, validateCreateComment , validateUpdateComment}= require("../models/Comments");
const {User} = require("../models/User");


/**---------------------------------------------------
 * @desc  create new comment
 * @router /api/comments
 * @method post
 * @access private (only logged in user)
------------------------------------------------------ */

module.exports.createCommentCtrl = asyncHandler(async(req,res) => {
console.log("REQUEST USER:", req.user);

    // 1- validation
   const {error} = validateCreateComment(req.body);
   if(error){
    return res.status(400).json({message : error.details[0].message});
   }
  // 2- get the profile of user
  const profile = await User.findById(req.user.id);
  const comment = await Comment.create({
    postId:req.body.postId,
    text: req.body.text,
    user:req.user.id,
    username: profile.username,
  })
    // 3- send response to the clint
    res.status(201).json(comment);


});


/**---------------------------------------------------
 * @desc  get all comment
 * @router /api/comments
 * @method GET
 * @access private (admin)
------------------------------------------------------ */

module.exports.getAllCommentCtrl = asyncHandler(async (req,res) =>{ 
   const comments = await Comment.find().populate("user");
   res.status(200).json(comments);


})

/**---------------------------------------------------
 * @desc  Delete comment
 * @router /api/comments/:id
 * @method DELETE
 * @access private (admin or owner)
------------------------------------------------------ */

module.exports.deleteCommentCtrl = asyncHandler(async (req,res) =>{ 
   const comment = await Comment.findById(req.params.id);
   if(!comment){ 
    return res.status(404).json({message: "comment not found"});
   }
   if(req.user.isAdmin || req.user.id === comment.user.toString()){
      await Comment.findByIdAndDelete(req.params.id);
      res.status(200).json({message:"comment has been deleted"});
   } else {
    res.status(403).json({message:"access denied , not allowed"});
     }
   
   
   });
   


/**---------------------------------------------------
 * @desc  Update comment
 * @router /api/comments/:id
 * @method PUT
 * @access private (only owner)
------------------------------------------------------ */

module.exports.updateCommentCtrl = asyncHandler(async(req,res) => {


    // 1- validation
   const {error} = validateUpdateComment(req.body);
   if(error){
    return res.status(400).json({message : error.details[0].message});
   }
  // 2- get the comments from DB
 const comment = await Comment.findById(req.params.id);
 if (!comment){ 
        return res.status(404).json({message : "comment not found"});
      }
    
// 3- Authorization
if(req.user.id !== comment.user.toString()){
   return res.status(403).json({message : "access denied only user himself can update  the comment"});
 }
 //4- Update comment
 const updatedComment = await Comment.findByIdAndUpdate(req.params.id,{
    $set:{
        text: req.body.text,
    }
 },{ new: true});

    // 5- send response to the clint
    res.status(200).json(updatedComment);


});







