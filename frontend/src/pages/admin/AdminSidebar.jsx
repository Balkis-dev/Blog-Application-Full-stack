import { Link } from "react-router-dom";
const AdminSidebar = () => {
    return ( 
       <div className="Admin-sidebar">
    
        <Link to ="/admin-dashboard" className="admin-sidebar-title" > 
           <i className="bi bi-column"></i>
                      Dashboard
           </Link>
           <ul className="admin-dashboard-list">
               <Link className="admin-sidebar-link" to="/admin-dashboard/users-table"> 
                 <i className="bi bi-person"></i>
                 Users
                </Link>
                <Link className="admin-sidebar-link "   to="/admin-dashboard/posts-table"> 
                 <i className="bi bi-fill-post"></i>
                Posts
                </Link>
                 <Link className="admin-sidebar-link"   to="/admin-dashboard/categories-table"> 
                 <i className="bi bi-tag-fill"> </i>
                 Category 
                </Link>
                 <Link    className="admin-sidebar-link"
                 to="/admin-dashboard/comments-table"> 
                 <i className="bi bi-left-text"></i>
                 Comments
                </Link>
                



           </ul> 

       </div> );
}
 
export default AdminSidebar;