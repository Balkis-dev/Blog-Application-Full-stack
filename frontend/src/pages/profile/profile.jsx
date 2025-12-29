import "./profile.css";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useDispatch ,useSelector } from "react-redux";
import {useParams ,  useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import UpdateProfileModel from "./UpdateProfileModel";
import { deleteProfile, getUserProfile, uploadProfilePhoto } from "../../redux/apiCalls/profileApiCall";
import PostItem from "../../components/posts/PostItem";
import {BeatLoader  } from "react-spinners";
import {logoutUser } from "../../redux/apiCalls/authApiCalls";
     
    
const Profile = () => {
    const dispatch = useDispatch();
    const { profile ,loading , isProfileDeleted }=  useSelector(state => state.profile );
    const { user }=  useSelector(state => state.auth );


    const [file , setFile] = useState(null);
    const [updateProfile , setUpdateProfile] = useState(false);
    
     const { id } = useParams();
      useEffect(()=>{

       dispatch(getUserProfile(id))
        window.scrollTo(0,0);
      },[id]);

       const navigate = useNavigate();
       useEffect(()=>{
        if(isProfileDeleted) {
          navigate("/")
        }
      },[navigate,isProfileDeleted]);

    
    
    //form submit handler
    const formSubmitHandler = (e)=>{
        e.preventDefault();
        if(!file) return toast.warning("there is no file!");
       
       const formData = new FormData() ;
       formData.append("image", file);
       dispatch(uploadProfilePhoto(formData));
        console.log("image uploaded");
      }

      //delate account handler

       const delateAccountHandler = ()=> {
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
    dispatch(deleteProfile(user?._id));
    dispatch(logoutUser());
   
  } 
});

    }
 
     
 if(loading){
     return ( 
      <div className="profile-loader">
        <BeatLoader />
      </div>
     ) }

    return (
         <section className="profile">
        <div className="profile-header">
           <div className="profile-image-wrapper">
            <img 
            src= {file? URL.createObjectURL(file) : profile?.profilePhoto.url} 
            alt=""
             className="profile-image" 
             
             />
             {
              user?._id === profile?._id && (
                 <form  onSubmit={formSubmitHandler} >
                <abbr title="choose profile photo">
                    <label 
                    htmlFor="file" 
                    className="bi bi-camera-fill upload-profile-photo-icon" ></label>
                </abbr>
                    <input 
                     style={{display: 'none'}} 
                    type="file"
                     name="file" 
                     id="file" 
                     onChange={(e) => setFile(e.target.files[0])}
                     />
                    <button className="update-profile-photo-btn" type="submit" >
                        upload
                    </button>
                </form>
              )
             }
           </div>
           <h1 className="profile-user-name">
             {profile?.username}
           </h1>
           <p className="profile-bio">
             {profile?.bio}
           </p>
           <div className="user-date-joined">
            <strong>Date Joined : </strong>
            <span> 
              {new Date(profile?.createdAt).toDateString()}  
             </span>
           </div>
           {
            user?._id === profile?._id && (
                   <button 
           onClick={() => setUpdateProfile(true)}
           className="profile-update-btn">
               <i className="bi bi-file-person-file"></i>
               Update Profile
           </button>
            )
           }
        
        </div> 
        <div className="profile-posts-list">
            <h2 className="profile-posts-list-title" > 
              {profile?.username}s post
            </h2>
         {
          profile?.posts?.map(post => 
            <PostItem 
            key={post._id} 
            post = {post}
            username={profile?.username}
            userId={profile?._id}
            />
          )
         }
        </div>
        {
          user?._id === profile?._id && (
              <button 
        onClick={delateAccountHandler} className="delate-account-btn">
            Delate your account
        </button>  
          )
        }
        
        {updateProfile && (
          <UpdateProfileModel profile={profile}  setUpdateProfile = {setUpdateProfile} />
        )}
    </section> );
}
 
export default Profile;