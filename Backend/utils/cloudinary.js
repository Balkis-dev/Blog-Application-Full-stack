const cloudinary = require("cloudinary").v2;

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
   api_key: process.env. CLOUDINARY_API_KEY,
  api_secret: process.env. CLOUDINARY_API_SECRET
})

// cloudinary upload image
const cloudinaryUploadImage = async (fileToUpload)=> {
    try {
        const data = await cloudinary.uploader.upload(fileToUpload, {
            resource_type:'auto',
        });
        return data;
    } catch (error) {
        console.log(error);
      throw new Error("Internal Server Error (cloudinary)");
    }
}



// cloudinary Remove image
const cloudinaryRemoveImage = async (imagePublicId)=> {
    try {
        const result = await cloudinary.uploader.destroy(imagePublicId);
        return result;
    } catch (error) {
       console.log(error);
      throw new Error("Internal Server Error (cloudinary)");
    }
};


// cloudinary Remove multiple image
const cloudinaryRemoveMultipleImage = async (PublicIds)=> {
    try {
        console.log("Cloudinary Public IDs:", PublicIds);

        // const result = await cloudinary.v2.api.delete_resources(PublicIds);
       const result = await cloudinary.api.delete_resources(PublicIds);

        return result;
    } catch (error) {
       console.log(error);
      throw new Error("Internal Server Error (cloudinary)");
    }
}




module.exports = {
 cloudinaryUploadImage,
 cloudinaryRemoveImage,
 cloudinaryRemoveMultipleImage

}