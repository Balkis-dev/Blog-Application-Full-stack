import { postActions  } from "../slices/postSlice";
import { commentActions  } from "../slices/commentSlice";
import request from "../../utils/request";
import{toast } from"react-toastify";


// create comment
export function createComment(newComment) {
    return async (dispatch, getState) => {
       try {
           const {data} = await request.post("/api/comments" ,newComment, {
            headers: {
                Authorization : "Bearer " + getState().auth.user.token,
            }
           })   
           dispatch(postActions.addCommentToPost(data));            
        } catch (error) {
           toast.error
        //    (error.response.data.message);
             (error.response?.data?.message || error.message || "Something went wrong")
           console.log(error);
        }
    }
}



// Update comment
export function updateComment(commentId , comment  ) {
    return async (dispatch, getState) => {
       try {
           const {data} = await request.put(`/api/comments/${commentId}`  ,comment, {
            headers: {
                Authorization : "Bearer " + getState().auth.user.token,
            }
           })   
           dispatch(postActions.updateCommentPost(data));            
        } catch (error) {
           toast.error
             (error.response?.data?.message || error.message || "Something went wrong")
           console.log(error);
        }
    }
}


// delete comment
export function deleteComment(commentId) {
    return async (dispatch, getState) => {
       try {
           await request.delete(`/api/comments/${commentId}`,{
            headers: {
                Authorization : "Bearer " + getState().auth.user.token,
            }
           })   
           dispatch(commentActions.deleteComments(commentId));  
           dispatch(postActions.deleteCommentFromPost(commentId));            
                    

        } catch (error) {
           toast.error
             (error.response?.data?.message || error.message || "Something went wrong")
          
        }
    }
}

// fetch all comment
export function fetchAllComments() {
    return async (dispatch, getState) => {
       try {
      const { data } =  await request.get(`/api/comments`,{
            headers: {
                Authorization : "Bearer " + getState().auth.user.token,
            }
           });            
           dispatch(commentActions.setComments(data));            
         } catch (error) {
           toast.error
             (error.response?.data?.message || error.message || "Something went wrong")
          
        }
    }
}
