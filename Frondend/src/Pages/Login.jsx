import {useState,useContext} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";
import { AuthContext } from "../context/Context";
import "../styles/auth.css";   

export default function Login(){

 const [data,setData]=useState({email:"",password:""});
 const {login}=useContext(AuthContext);
 const nav = useNavigate();

 const handleSubmit=async e=>{
  e.preventDefault();
  const res=await axios.post("http://localhost:5000/api/auth/login",data);
  login(res.data);
  nav("/");
 };

 return(
  <div className="auth-container">   {/* wrapper added */}
   <form className="auth-card" onSubmit={handleSubmit}>

    <h2>Login</h2>

    <input
     placeholder="Email"
     onChange={e=>setData({...data,email:e.target.value})}
    />

    <input
     type="password"
     placeholder="Password"
     onChange={e=>setData({...data,password:e.target.value})}
    />

    <button>Login</button>

   </form>
  </div>
 );
}