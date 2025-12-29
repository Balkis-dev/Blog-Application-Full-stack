const router = require("express").Router();
const {createCategoryCtrl, getAllCategoryCtrl, deleteCategoryCtrl} = require("../controllers/categoryController");
const {verifyTokenAndAdmin} = require("../middlewares/verifyToken")
const validateObjectId = require("../middlewares/validateObjectId");
// /api/categories
router.route("/")
.post(verifyTokenAndAdmin, createCategoryCtrl)
.get(getAllCategoryCtrl);

// /api/categories/:id
router.route("/:id")
.delete(validateObjectId,verifyTokenAndAdmin,deleteCategoryCtrl);







module.exports = router;