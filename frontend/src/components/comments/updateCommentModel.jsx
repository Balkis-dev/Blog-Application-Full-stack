import { useState } from "react";
import "./update-comment.css";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { updateComment } from "../../redux/apiCalls/commentApiCall";


const UpdateCommentModel = ({setUpdateComment ,commentForUpdate}) => {
 const dispatch = useDispatch();
  const [text , setText] = useState(commentForUpdate?.text);
  

 // form submit handler
  const formSubmitHandler = (e)=> {
    e.preventDefault();
     
     if(text.trim() === "") return toast.error("Please write something");
  
    console.log("TEXT SENT:", text);

    dispatch(updateComment(commentForUpdate._id , {text}));
   if (!commentForUpdate|| typeof commentForUpdate._id !== "string") {
    console.log("invalid comment object" , commentForUpdate);
    return toast.error("invalid comment id");
   }

    setUpdateComment(false);
  }


    return (  
        <div className="update-post">
             <form  onSubmit={formSubmitHandler} className="update-comment-form">
                <abbr title="close">
                    <i 
                    onClick={()=> setUpdateComment(false)}
                     className="bi bi-x-circle-fill update-comment-form-close"></i>
                </abbr>
                <h1 className="update-comment-title">
                    Edit Comment
                </h1>
                <input type="text"
                className="update-comment-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                
                />
                
                 <button 
                 type="submit"
                  className="update-comment-btn">
                   Edit Comment
                 </button>

             </form>
        </div>
    );
}
 
export default UpdateCommentModel;
