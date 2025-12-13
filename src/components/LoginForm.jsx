import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {axiosInstance} from "../utils/axiosInstance"
import { API_PATHS } from "../utils/apiPath";
import { UserContext } from "../context/UserContext";
const LoginForm = (props) => {
  const [username,setUsername] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState(null);
  const navigate = useNavigate();
  const {updateUser} = useContext(UserContext);
  const handleLoginForm = async (event)=>{
    event.preventDefault();
    if(!username){
      setError("please enter username");
      return;
    }
    if(!password){
      setError("please enter password");
      return;
    }
    setError("");
    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN,{
        username,
        password,
      })
      const {token , user} = response.data;
      if(token){
        localStorage.setItem("token",token);
        updateUser(user);
        navigate("/home")
      }
    }
     catch (error) {
      if(error.response && error.response.data && error.response.data.message){
        setError(error.response.data.message);
        console.error("Backend server error",error);
      }
      else{
        setError("Something went wrong. Please try again later.")
        console.error("Something went wrong :",error);
      }
    }
  }
  return (
      <div className="signUpInForm">
        <h2>Welcome Back !</h2>
        <form onSubmit={handleLoginForm}>
          <input type="text" placeholder="Username" onChange={({target})=>{setUsername(target.value)}}/>
          <input type="password" placeholder="Password" onChange={({target})=>setPassword(target.value)} />
          {error && <p className="error">{error}</p>}
          <button>Login</button>
        </form>
        <small>do not have account <Link to={"/signup"}>create account</Link></small>
      </div>
  );
};

export default LoginForm;
