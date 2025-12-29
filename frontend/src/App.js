import{BrowserRouter, Routes, Route , Navigate} from "react-router-dom";
import Header from "./components/header/Header";
import Home from "./pages/home/Home";
import Login from "./pages/forms/Login";
import Register from "./pages/forms/Register";
import PostPage from"./pages/posts-page/PostPage";
import CreatePosts from "./pages/create-post/CreatePost";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Footer from "./components/footer/Footer";
import PostDetails from "./components/post-details/PostDetails";
import {ToastContainer } from "react-toastify";
import Category from "./pages/category/Category";
import Profile from "./pages/profile/profile";
import UsersTable from "./pages/admin/UsersTable";
import PostsTable from "./pages/admin/PostTable";
import CategoriesTable from "./pages/admin/CategoriesTable";
import CommentTable from "./pages/admin/CommentTable";
import ForgotPassword from "./pages/forms/ForgotPassword";
import ResetPassword from "./pages/forms/ResetPassword";
import NotFound from "./pages/home/note.fond/NotFound";
import {  useSelector} from "react-redux";
import VerifyEmail from "./pages/verify-email/VrifyEmail";
function App() {


  const {  user } = useSelector(state => state.auth);
  console.log("USER IN APP:", user);
  return (
    <BrowserRouter >
      <ToastContainer theme="colored" position="top-center" />
       <Header/>
       <Routes>

        < Route path="/" element={<Home/>} />
        < Route path="/login" element={!user ? <Login/> :<Navigate to="/" /> }/>
        < Route path="/register" element={!user ? <Register/> : <Navigate to="/" /> }/>
         < Route path="/users/:userId/verify/:token" 
         element={!user ? <VerifyEmail/> : <Navigate to="/" /> }/>

        < Route path="/forgot-password" element={<ForgotPassword/>}/>
        < Route path="/reset-password/:userId/:token" element={<ResetPassword/>}/>

        < Route path="/profile/:id" element={<Profile/>}/>

        < Route path="/posts" element={<PostPage/>}/>
        < Route path="/posts/create-post" element={user ?  <CreatePosts/> : <Navigate to="/" />}/>
        < Route path="/posts/details/:id" element={<PostDetails/>}/>
        < Route path="/posts/categories/:category" element={<Category/>}/>

      < Route path="/admin-dashboard" element= { user?.isAdmin? <AdminDashboard/> :  <Navigate to="/"/>}/>
        < Route path="/admin-dashboard/users-table" element={user?.isAdmin? <UsersTable/> : <Navigate to="/" /> }/>
        < Route path="/admin-dashboard/posts-table" element={ user?.isAdmin? <PostsTable/> : <Navigate to="/" /> }/>
        < Route path="/admin-dashboard/categories-table" element={user?.isAdmin?   <CategoriesTable/> : <Navigate to="/" /> }/>
        < Route path="/admin-dashboard/comments-table" element={user?.isAdmin? <CommentTable/> : <Navigate to="/" /> }/> 

     

        <Route path="*" element= {<NotFound/>}  > 

        </Route>
     </Routes>
     <Footer/>
    </BrowserRouter>
  
  )};

export default App;
