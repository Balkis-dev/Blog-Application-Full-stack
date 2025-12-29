import { Link , useNavigate} from "react-router-dom";
import "./form.css";
import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch  , useSelector} from "react-redux"
import { registerUser } from "../../redux/apiCalls/authApiCalls";
import Swal from "sweetalert2";

const Register  = () => {

    const dispatch = useDispatch()
    const {registerMessage } = useSelector(state => state.auth)

     const [username , setUsername] = useState("");
     const [email , setEmail] = useState("");
     const [Password , setPassword] = useState("");

     // form submit handler

     const formSubmitHandler = (e) => {
        e.preventDefault();
        if(username.trim() === "") return toast.error("Username is required");
        if(email.trim() === "") return toast.error("Email is required");
        if(Password.trim() === "") return toast.error("Password is required");
       
       dispatch(registerUser({username ,email,Password}))
     }

     const navigate = useNavigate();
     if(registerMessage) {
        Swal.fire({ 
          title: registerMessage,
          icon: "success"
        }).then(isOk => { 
            navigate("/login")
        })
     }


    return ( 
        <section className="form-container">
            <h1 className="form-title">
                Create new account
            </h1>
            <form 
            onSubmit={formSubmitHandler}
            className="form">
                <div className="form-group">
                    <label
                    className="form-label"
                    htmlFor="username ">
                        Username
                    </label>
                    <input 
                    type="text" 
                    className="form-input" 
                    id="username"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value) }
                    />
                 </div>
           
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
                    Register
                 </button>
            </form>
            <div className="form-footer">
                Already have an account <Link to="/login" >Login  </Link>
            </div>

        </section>
     );
}
 
export default  Register;