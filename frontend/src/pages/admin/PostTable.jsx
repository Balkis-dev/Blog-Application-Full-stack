import { Link } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import "./admin-table.css";
import Swal from "sweetalert2";
import {useDispatch,useSelector } from "react-redux"
import { useEffect } from "react";
import { getAllPosts ,deletePost } from "../../redux/apiCalls/postApiCall";

const PostsTable = () => {
         const dispatch = useDispatch();
           const {posts } = useSelector(state => state.post);

           useEffect(()=> {
            dispatch(getAllPosts());
           },[dispatch]);
         // delate Post handler 
          const delatePostHandler = (postId)=> {
                  Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
          }).then((result) => {
            if (result.isConfirmed) {
              dispatch(deletePost(postId))
            }
          });
        }
          
          
    return ( 
        <section className="table container">
            <AdminSidebar/>
            <div className="table-wrapper">
                <h1 className="table-title">Users</h1>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Count </th>
                            <th>User </th>     
                            <th>Post Title </th>
                            <th>Action </th>
                            
                        </tr>
                    </thead>
                    <tbody>
                        {posts.map((item , index)  => (
                            <tr  key={item._id} >
                                <td>{ index+1}</td>
                                <td>
                                     <div className="table-image">
                                    <img 
                                    src={item.user.profilePhoto?.url} 
                                    alt="" 
                                    className="table-user-image" 
                                    />
                                    <span className="table-username"> 
                                        {item.user.username}
                                    </span>
                                </div>
                                </td>

                                <td>{posts.title}</td>
                                <td>
                                    <div className="table-button-group">
                                        <button type="button">
                                            <Link  to={`/Posts/details/${item._id}  `}> 
                                            View posts
                                             </Link>
                                        </button>
                                        <button onClick={()=>delatePostHandler(item._id)} >Delate Post</button>
                                    </div>
                                </td>
                            </tr>
                        )) }
                    </tbody>
                </table>
            </div>
        </section>
     );
}
 
export default PostsTable ;


