import {useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";
import "../styles/auth.css";  

export default function Signup(){

 const [data,setData]=useState({name:"",email:"",password:""});
 const nav = useNavigate();

 const handleSubmit=async e=>{
  e.preventDefault();
  const res=await axios.post("http://localhost:5000/api/auth/signup",data);

  if(res.data){
   alert("Signup success");
   nav("/login");
  }
 };

 return(
  <div className="auth-container">

   <form className="auth-card" onSubmit={handleSubmit}>

    <h2>Signup</h2>

    <input
     placeholder="Name"
     onChange={e=>setData({...data,name:e.target.value})}
    />

    <input
     placeholder="Email"
     onChange={e=>setData({...data,email:e.target.value})}
    />

    <input
     type="password"
     placeholder="Password"
     onChange={e=>setData({...data,password:e.target.value})}
    />

    <button>Signup</button>

   </form>

  </div>
 );
}