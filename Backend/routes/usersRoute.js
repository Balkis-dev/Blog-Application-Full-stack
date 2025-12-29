
const router = require("express").Router();
const { getAllUsersCtrl, getOneUserProfileCtrl, updateUserProfileCtrl, getAllUsersCountCtrl, profilePhotoUploadCtrl, delateUserProfileCtrl } = require("../controllers/usersControler");
const { verifyTokenAndAdmin, verifyTokenAndOnlyUser, verifyToken, verifyTokenAndAuthorization } = require("../middlewares/verifyToken");
const validateObjectId = require("../middlewares/validateObjectId");
const  {validateUpdateUser}  = require("../models/User");
const photoUpload = require("../middlewares/photoUpload");


// / api/users/profile
router.route("/profile"). get(verifyTokenAndAdmin , getAllUsersCtrl);


// / api/users/profile/id
router.route("/profile/:id")
. get( validateObjectId, getOneUserProfileCtrl)
. put( validateObjectId,verifyTokenAndOnlyUser, updateUserProfileCtrl)
.delete(validateObjectId,verifyTokenAndAuthorization,delateUserProfileCtrl);


// / api/users/count
router.route("/count"). get(verifyTokenAndAdmin , getAllUsersCountCtrl);


// / api/users/profile/profile-photo-upload
router.route("/profile/profile-photo-upload")
. post(verifyToken, photoUpload.single("image"), profilePhotoUploadCtrl);

module.exports = router;




