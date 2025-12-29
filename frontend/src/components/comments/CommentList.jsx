import { useState } from "react";
import "./commentList.css";
import Swal from "sweetalert2";
import UpdateCommentModel from "./updateCommentModel";
import { useDispatch, useSelector} from "react-redux";
import{deleteComment } from "../../redux/apiCalls/commentApiCall";

const CommentList = ({ comments }) => {
       const dispatch = useDispatch();
     const { user} = useSelector(state => state.auth);
     const [updateComment , setUpdateComment] = useState(false);
     const [commentForUpdate , setCommentForUpdate] = useState(null);
   

     // update comment handler 
     const updateCommentHandler = (comment) => { 
      setCommentForUpdate(comment);
      setUpdateComment(true);
     }
     
   
        const deleteCommentHandler = (commentId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this comment!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deleteComment(commentId)); // هنا نرسل thunk الصحيح
        Swal.fire({
          title: "Deleted!",
          text: "Your comment has been deleted.",
          icon: "success",
        });
      }
    });
  };

    return ( 
        <div className="comment-list">
            <h4 className="comment-list-count">{comments?.length} Comments </h4>
            {comments?.map(comment => (
                <div key={comment._id} className="comment-item">
                 <div className="comment-item-info">
                      <div className="comment-item-username">
                      {/* {comment.username} */}
                      {comment.user?.username || comment.username}

                   </div>
                   <div className="comment-item-time">
                   
                  { new Date (comment.createdAt).toDateString()}
                   </div>
                 </div>
                 <p className="comment-item-text">
                    {comment.text} 
                 </p>
                  { user?._id === comment.user && 
                  ( 
                    <div className="comment-item-icon-wrapper">
                       <i onClick={() => updateCommentHandler(comment)}
                        className="bi bi-pencil-square"></i>
                       <i  onClick={() => deleteCommentHandler(comment?._id)} 
                        className="bi bi-trash-fill"></i>
                    </div>
                     )
                   }
                 </div>
            ))}
            {updateComment && (<UpdateCommentModel 
            commentForUpdate={commentForUpdate} 
            setUpdateComment={setUpdateComment}
             />
            )}
            </div>
    );
     
  };
 
export default CommentList;