import "./form.css";
import { useState } from "react";
import { toast } from "react-toastify";
import {useDispatch  } from "react-redux";
import { forgoPassword } from "../../redux/apiCalls/passwordApiCall";


const ForgotPassword  = () => {
     const dispatch = useDispatch();
     
     const [email , setEmail] = useState("");
    

     // form submit handler

     const formSubmitHandler = (e) => {
        e.preventDefault();
        if(email.trim() === "") return toast.error("Email is required");
       
     dispatch(forgoPassword(email));
     }


    return ( 
        <section className="form-container">
            <h1 className="form-title">
               Forgot Password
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

            
                 <button
                 className="form-btn"
                 type="submit">
                    Submit
                 </button>
            </form>
            

        </section>
     );
}
 
export default  ForgotPassword;