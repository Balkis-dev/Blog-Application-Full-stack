const fs = require("fs");
const path = require("path");
const asyncHandler = require("express-async-handler");
const {Post , validateCreatePost, validateUpdatePost} = require("../models/Post");
const{ cloudinaryUploadImage, cloudinaryRemoveImage} = require("../utils/cloudinary");
const User = require("../models/User");
const {Comment} = require("../models/Comments")



/**---------------------------------------------------
 * @desc  create new post
 * @router /api/posts
 * @method post
 * @access private (only logged in user)
------------------------------------------------------ */

module.exports.createPostCtrl = asyncHandler(async(req,res) => {
    // 1- validation for image
        if(!req.file){
            return res.status(400).json({message : "no image provide"});

        }

    // 2- validation for data
    const { error } = validateCreatePost(req.body);
        if (error) {
            return res.status(400).json({message : error.details[0].message});
        }
    // 3- upload photo
        const imagePath = path.join(__dirname,`../images/${req.file.filename}`);
        const result = await cloudinaryUploadImage(imagePath);

    // 4-  create new post and save it to the DB
        const post = await Post.create({
            title:req.body.title,
            description:req.body.description,
            category : req.body.category.toLowerCase().trim(),
            user: req.user.id,
            image: {
                url:result.secure_url,
                publicId: result.public_id,
            }


        });


    // 5- send response to the clint
    res.status(201).json(post);
    // 6- remove image from the server
     fs.unlinkSync(imagePath);
    
})

/**---------------------------------------------------
 * @desc  get all post
 * @router /api/posts
 * @method post
 * @access public
------------------------------------------------------ */

module.exports .getAllPostsCtrl = asyncHandler(async(req,res) => {
  const POST_PER_PAGE =3;
  const {pageNumber,category}= req.query;
  // ana adifta di
  let posts;
  // ana adifta di

 if(pageNumber){
     posts =  await Post.find()
     .skip((pageNumber-1)*POST_PER_PAGE)
     .limit(POST_PER_PAGE)
     .sort({createdAt:-1 })
     .populate("user",["-password"]) ;
    }else if(category) {
        posts = await Post.find({category:category.toLowerCase().trim()})
        .sort({createdAt:-1 })
         .populate("user",["-password"]);
    }else { 
        posts = (await Post.find()
        .sort({createdAt:-1 })
        .populate("user",["-password"])
        );
    }
    
    res.status(200).json(posts);
});



/**---------------------------------------------------
 * @desc  get single post
 * @router /api/posts/:id
 * @method get
 * @access public
------------------------------------------------------ */

 module.exports.getSinglePostCtrl = asyncHandler(async(req,res) => {
   const post = await Post.findById(req.params.id)
   .populate("user" , ["-password"])
   .populate("comments");
   if(!post){
     return res.status(404).json({message: 'post not found'});
   }


   res.status(200).json(post);
 });
   
   
   
/**---------------------------------------------------
 * @desc  get post count
 * @router /api/posts/count
 * @method get
 * @access public
------------------------------------------------------ */

 module.exports.getPostCountCtrl = asyncHandler(async(req,res) => {
   const count = await Post.countDocuments();
   

   res.status(200).json(count);
 });
   


/**---------------------------------------------------
 * @desc  Delete  post
 * @router /api/posts/:id
 * @method delete
 * @access private (only admin or the owner of the post)
------------------------------------------------------ */

 module.exports.delatePostCtrl = asyncHandler(async(req,res) => {
   const post = await Post.findById(req.params.id);
   if(!post){
     return res.status(404).json({message: 'post not found'});
   }
    if(req.user.isAdmin || req.user.id === post.user.toString()){
        await Post.findByIdAndDelete(req.params.id);
        await cloudinaryRemoveImage(post.image.publicId);

//  do delate all comments
    await Comment.deleteMany({postId: post._id});
   
    res.status(200).json({message : "post has been deleted successfully" ,
         postId:post._id});
         

    }else{
         res.status(403).json({message: "access denied , forbidden"});
        }
  
   
 });
   

/**---------------------------------------------------
 * @desc  update post
 * @router /api/posts/id
 * @method PUT
 * @access private only owner of the post
------------------------------------------------------ */

 module.exports.updatePostCtrl = asyncHandler(async(req,res) => {
   // 1- validation
   const {error} = validateUpdatePost(req.body);
   if(error){ 
     return res.status(400).json({message:error.details[0].message})
   }
   
   //2- get the post from the DB and check if post exist
    const post = await Post.findById(req.params.id);
    if(!post){ return res.status(404).json({message:"post not found"})
    }
   //3- check if this post belong to logged in user
   if(req.user.id !== post.user.toString()){
    return res.status(403).json({message:"access denied , you are not allowed"});
   } 
   // 4- update post
   const updatedPost = await Post.findByIdAndUpdate(req.params.id , {
    $set:{
        title:req.body.title,
        description:req.body.description,
        category:req.body.category,
    },
   },
   { new:true}
).populate("user",["-password"])
   //5- send response to clint
   res.status(200).json(updatedPost);

  });
    


/**---------------------------------------------------
 * @desc  update post image
 * @router /api/posts/update_image/id
 * @method PUT
 * @access private only owner of the post
------------------------------------------------------ */

 module.exports.updateImageCtrl = asyncHandler(async(req,res) => {
   // 1- validation
   
   if(!req.file){ 
     return res.status(400).json({message:"no image provided"});
   }
   
   //2- get the post from the DB and check if post exist
    const post = await Post.findById(req.params.id);
    if(!post){ return res.status(404).json({message:"post not found"})
    }
   //3- check if this post belong to logged in user
   if(req.user.id !== post.user.toString()){
    return res.status(403).json({message:"access denied , you are not allowed"});
   } 
   // 4- delete the old  image
   await cloudinaryRemoveImage(post.image.publicId);
  // 5- upload new image
  const imagePath = path.join(__dirname,`..//images/${req.file.filename}`)
  const result = await cloudinaryUploadImage(imagePath);

  // 6- update the image field in DB
   const updatedPost = await Post.findByIdAndUpdate(req.params.id , {
    $set:{
        image:{
            url:result.secure_url,
            publicId: result.public_id,
        }
    },
   },
   { new:true}
);

 //7- send response to clint
  res.status(200).json(updatedPost);
  
  // 8- remove image from the server
  fs.unlinkSync(imagePath);

  });
    


/**---------------------------------------------------
 * @desc  Toggle
 * @router /api/posts/like/id
 * @method PUT
 * @access private only logged in user
------------------------------------------------------ */
module.exports.toggleLikeCtrl= asyncHandler(async(req,res)=> {
    const loggedInUser = req.user.id ;
    const {id: postId} = req.params;

    let post = await Post.findById(postId);
    if(!post){
        return res.status(404).json({message : "post not found"});
       }
      
     const isPostAlreadyLiked = post.likes.includes(loggedInUser) ;//findByIdAndUpdate(
        //(user) => user.toString()=== loggedInUser);
        if(isPostAlreadyLiked){
            post = await Post.findByIdAndUpdate(postId,{
                $pull: {likes: loggedInUser}
            }, {new : true});
        } else{
            post = await Post.findByIdAndUpdate(postId,
                {
                    $push: {likes : loggedInUser}
                },
                {new : true})
        }

      res.status(200).json(post);
} )

