import { Link } from "react-router-dom";
import "./form.css";
import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { loginUser } from "../../redux/apiCalls/authApiCalls";

const Login  = () => {

     
     const [email , setEmail] = useState("");
     const [Password , setPassword] = useState("");

     const dispatch = useDispatch();

     // form submit handler

     const formSubmitHandler = (e) => {
        console.log("FORM SUBMITTED");

        e.preventDefault();
        if(email.trim() === "") return toast.error("Email is required");
        if(Password.trim() === "") return toast.error("Password is required");
       
      
       dispatch(loginUser({ email,Password}));
     }


    return ( 
        <section className="form-container">
            <h1 className="form-title">
                login to your account
            </h1>
            <form 
            onSubmit={formSubmitHandler}
            className="form">
               
           
               <div className="form-group">
                    <label 
                     className="form-label"
                    htmlFor="email ">
                        Email
                    </label>
                    <input 
                    type="email" 
                    className="form-input" 
                    id="email"
                    placeholder="Enter your email"
                     value={email}
                    onChange={(e) => setEmail(e.target.value) }
                    />
                 </div>

            <div className="form-group">
                    <label 
                     className="form-label"
                    htmlFor="password ">
                        Password
                    </label>
                    <input 
                    type="password" 
                    className="form-input" 
                    id="password"
                    placeholder="Enter your password"
                     value={Password}
                    onChange={(e) => setPassword(e.target.value) }
                    />
                 </div>
                 <button
                 className="form-btn"
                 type="submit">
                    Login
                 </button>
            </form>
            <div className="form-footer">
                Did you forgot your password ?
                 <Link to="/forgot-password" >Forgot Password  </Link>
            </div>

        </section>
     );
}
 
export default  Login;