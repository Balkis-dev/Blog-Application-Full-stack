const router = require("express").Router();
const {createCommentCtrl, getAllCommentCtrl, deleteCommentCtrl, updateCommentCtrl} = require("../controllers/commentsController");
const {verifyToken, verifyTokenAndAdmin} = require("../middlewares/verifyToken");
const validateObjectId = require("../middlewares/validateObjectId");
const { validateUpdateComment } = require("../models/Comments");
// /api/comment
router.route("/")
.post(verifyToken,createCommentCtrl)
.get(verifyTokenAndAdmin,getAllCommentCtrl);

// /api/comment/:id
router.route("/:id")
.delete(verifyToken,validateObjectId,deleteCommentCtrl)
.put(verifyToken,validateObjectId,updateCommentCtrl);




module.exports = router;