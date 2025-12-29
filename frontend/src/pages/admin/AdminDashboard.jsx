import AdminMain from "./AdminMain";
import AdminSidebar from "./AdminSidebar";
import AddCategoryForm from "./AddCategoryForm"
import"./admin.css";




const AdminDashboard = () => {
    return ( 
        <section className="admin-dashboard">
         <AdminSidebar/>   
         <AdminMain/>
      < AddCategoryForm/> 
        </section>

    );
}
 
export default AdminDashboard;