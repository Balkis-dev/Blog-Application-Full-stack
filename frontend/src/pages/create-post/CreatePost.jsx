import { useState , useEffect } from "react";
import "./createPost.css";
import { toast } from "react-toastify";
import {useSelector , useDispatch } from "react-redux";
import {useNavigate } from "react-router-dom";
import { createPost } from "../../redux/apiCalls/postApiCall";
import {CircleLoader } from "react-spinners";
import { fetchCategories } from "../../redux/apiCalls/categoryApiCall";

const  CreatePost = () => {  
    const dispatch = useDispatch();
    const {loading ,isPostCreated } =useSelector(state => state.post);
    const { categories } = useSelector(state => state.category);


    const [title , setTitle] =useState("");       
  const [description , setDescription] =useState("");
  const [category , setCategory] =useState("");
 const [file , setFile] =useState(null);
 // form submit Handler
  const formSubmitHandler = (e) => {
    e.preventDefault();

    if(title.trim() === "") return toast.error("Post Title Is Required");
   if(category.trim() === "") return toast.error(" Post category  is required");
   if(description.trim() === "") return toast.error(" Post description  is required");
   if(!file) return toast.error("post image  is required");
  
   const formData = new FormData();
   formData.append("title" , title);  
   formData.append("description" ,description);  
   formData.append("image" , file);  
   formData.append("category" ,category);  

   // send form data to the server
   dispatch(createPost(formData));

   console.log({title,description,category,file})

  } ;

  const Navigate = useNavigate();
  useEffect(()=> {
    if(isPostCreated) {
        Navigate("/")
    }
  }, [isPostCreated , Navigate]);
  useEffect(() => {
    dispatch(fetchCategories());
  });


    return ( 
        <section className="create-post ">
            <h1 className="create-post-title">
                Create New Post
            </h1>
            <form 
            onSubmit={formSubmitHandler}
            className="create-post-form">
                <input
                 type="text"
                 placeholder="Post Title" 
                 className="create-post-input"
                 value={title}
                 onChange={(e) => setTitle(e.target.value)}/>
                 <select 
                 value={category}
                 onChange={(e) => setCategory(e.target.value)}
                 className="create-post-input" >
                    <option disabled value="">
                        Select A Category
                    </option>
                      {categories.map(category => 
                      <option 
                      key={category._id}
                      value={category.title} >
                        {category.title }
                        </option>
                     ) }   
                   </select>
                 <textarea 
                 className="create-post-textarea " 
                 rows="5"
                 placeholder="post Description"
                 value={description}
                 onChange={(e) => setDescription(e.target.value)}

                 >
                    
                 </textarea>
                 <input 
                 type="file" 
                 name="file"
                  id="file"
                 className="create-post-upload"
                onChange={(e) => setFile(e.target.files[0])}

                />
                <button type="submit" className="create-post-btn ">
                    {
                         loading ?( <CircleLoader /> ) : "Create"
                    }
                     Create
                </button>
            </form>
        </section>
    );
}
 
export default CreatePost ;