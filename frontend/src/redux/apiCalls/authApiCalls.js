import { authActions  } from "../slices/authSlice";
import request from "../../utils/request";
import{toast } from"react-toastify";


// login User
export function loginUser(user) {
    return async (dispatch) => {

         console.log("LOGIN FUNCTION CALLED", user); 
        try {
                const {data} = await request.post("/api/auth/login" ,user)   

                dispatch(authActions.login(data));
                localStorage.setItem("userInfo" , JSON.stringify(data));
            
        } catch (error) {
           toast.error(error.response.data.message);
           console.log(error);
        }
    }
}


// logout User
export function logoutUser() {
    return  (dispatch) => {
       dispatch(authActions.logout());
       localStorage.removeItem("userInfo");
    }
}



//register User
export function registerUser(user) {
    return async (dispatch) => {
       try {
            const {data} = await request.post("/api/auth/register" ,user)   
            dispatch(authActions.register(data.message));            
           } catch (error) {
             toast.error(error.response.data.message);

   

           }
    }
}




//verify email
export function verifyEmail(userId,token) {
    return async (dispatch) => {
       try {
            await request.get(`/api/auth/users/${userId}/verify/${token}`);
            dispatch(authActions.setIsEmailVerified());            
           } catch (error) {
            //  toast.error(error.response.data.message);
           console.log(error)
           }
    }
}



