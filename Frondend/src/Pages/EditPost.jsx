import {useEffect,useState} from "react";
import {useParams,useNavigate} from "react-router-dom";
import api,{authHeader} from "../api/postApi";
import "../styles/forms.css"

export default function EditPost(){
 const {id}=useParams();
 const nav=useNavigate();
 const [data,setData]=useState({title:"",content:""});

 useEffect(()=>{
  api.get("/"+id).then(res=>setData(res.data));
 },[]);

 const submit=async e=>{
  e.preventDefault();
  await api.put("/"+id,data,authHeader());
  nav("/");
 };

 return(
  <form onSubmit={submit} className="form">
   <input value={data.title} onChange={e=>setData({...data,title:e.target.value})}/>
   <textarea value={data.content} onChange={e=>setData({...data,content:e.target.value})}/>
   <button>Update</button>
  </form>
 );
}