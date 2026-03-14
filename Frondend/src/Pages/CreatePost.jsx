import {useState,useContext} from "react";
import api,{authHeader} from "../api/postApi";
import {AuthContext} from "../context/Context";
import {useNavigate} from "react-router-dom";

export default function CreatePost(){
 const [data,setData]=useState({title:"",content:""});
 const {user}=useContext(AuthContext);
 const nav=useNavigate();

 const submit=async e=>{
  e.preventDefault();
  await api.post("/",{
   ...data,
   authorName:user.user.name
  },authHeader());
  nav("/");
 };

 return(
  <form onSubmit={submit} className="form">
   <input placeholder="Title" onChange={e=>setData({...data,title:e.target.value})}/>
   <textarea placeholder="Content" onChange={e=>setData({...data,content:e.target.value})}/>
   <button>Publish</button>
  </form>
 );
}