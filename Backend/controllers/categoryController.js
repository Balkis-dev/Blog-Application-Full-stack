const asyncHandler = require("express-async-handler");
const {Category , validateCreateCategory}= require("../models/Category");



/**---------------------------------------------------
 * @desc  create new category
 * @router /api/ category
 * @method POST
 * @access private (only admin)
------------------------------------------------------ */

module.exports.createCategoryCtrl = asyncHandler(async(req,res) =>{ 
 
  const {error}= validateCreateCategory(req.body);
  if(error) {
    return res.status(400).json({message : error.details[0].message});
  }
 const category = await Category.create({
    title:req.body.title,
    user:req.user.id
    });

  res.status(201).json(category);

 });



/**---------------------------------------------------
 * @desc  get all  category
 * @router /api/ category
 * @method GET
 * @access public
------------------------------------------------------ */
module.exports.getAllCategoryCtrl = asyncHandler(async(req,res) =>{ 
  const categories = await Category.find();
  res.status(201).json(categories);

 });


/**---------------------------------------------------
 * @desc  Delete  category
 * @router /api/ category/:id
 * @method DELETE
 * @access private (only admin)
------------------------------------------------------ */
module.exports.deleteCategoryCtrl = asyncHandler(async(req,res) =>{ 
   const category = await Category.findByIdAndDelete(req.params.id);
   if(!category) {
    return res.status(404).json({message :"category not found"});
   }
   
   await Category.findById(req.params.id);

  res.status(200).json({
    message:"category has been deleted successfully",
    categoryId: category._id,
  });

 });





