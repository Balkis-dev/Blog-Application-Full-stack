const router = require("express").Router();
const{createPostCtrl, getAllPostsCtrl, getSinglePostCtrl, getPostCountCtrl, delatePostCtrl, updatePostCtrl, updateImageCtrl, toggleLikeCtrl} = require("../controllers/postsController");
const photoUpload = require("../middlewares/photoUpload");
const {verifyToken} = require("../middlewares/verifyToken");
const validateObjectId = require("../middlewares/validateObjectId");
// /api/posts
router.route("/")
.post(verifyToken,photoUpload.single("image"), createPostCtrl)
.get(getAllPostsCtrl);

// /api/count
router.route("/count")
.get(getPostCountCtrl);
// /api/:id
router.route("/:id")
.get(validateObjectId,getSinglePostCtrl )
.delete(validateObjectId,verifyToken,delatePostCtrl)
.put(validateObjectId,verifyToken,updatePostCtrl);

// /api/posts/upload_image/:id
router.route("/update_image/:id")
.put(validateObjectId,verifyToken, photoUpload.single("image"), updateImageCtrl)

// /api/posts/like/:id
router.route("/like/:id")
.put(validateObjectId,verifyToken,toggleLikeCtrl );

module.exports = router;