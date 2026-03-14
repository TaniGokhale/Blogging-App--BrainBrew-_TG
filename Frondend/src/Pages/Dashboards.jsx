import {useEffect,useState,useContext} from "react";
import api,{authHeader} from "../api/postApi";
import {useNavigate} from "react-router-dom";
import {AuthContext} from "../context/Context";
import "../styles/dashboard.css";

export default function Dashboard(){

 const [posts,setPosts]=useState([]);
 const nav=useNavigate();
 const {user}=useContext(AuthContext);

 useEffect(()=>{
  api.get("/user/my",authHeader()).then(res=>setPosts(res.data));
 },[]);

 const handleDelete = async(id)=>{
   await api.delete("/"+id,authHeader());
   setPosts(posts.filter(p=>p._id!==id));
 };

 return(
  <div className="dash">

   <div className="dash-header">
      <h1>Welcome, {user?.user?.name || "User"} 👋</h1>
      <p>Manage your blogs here</p>
   </div>

   <div className="dash-top">
  <h1 className="dashboard-title">Your Dashboard</h1>

  <button
    className="create-btn"
    onClick={() => nav("/create")}
  >
    + Create Post
  </button>
</div>

   <div className="dash-stats">

      <div className="stat">
        <h4>Total Posts</h4>
        <span>{posts.length}</span>
      </div>

      <div className="stat">
        <h4>Total Likes</h4>
        <span>{posts.reduce((a,b)=>a+b.likes,0)}</span>
      </div>

      <div className="stat">
        <h4>Total Views</h4>
        <span>{posts.reduce((a,b)=>a+b.views,0)}</span>
      </div>

   </div>


   <h2 className="section-title">Your Blogs</h2>

   <div className="dash-cards">

   {posts.length===0 ? (
     <p className="empty">You haven’t created any blog yet</p>
   ):(
     posts.map(p=>(
      <div className="dash-card" key={p._id}>

        <h3>{p.title}</h3>

        <p className="meta">
          ❤️ {p.likes} &nbsp;&nbsp; 👁 {p.views}
        </p>

        <div className="actions">
          <button onClick={()=>nav(`/edit/${p._id}`)}>Edit</button>
          <button className="del" onClick={()=>handleDelete(p._id)}>Delete</button>
        </div>

      </div>
     ))
   )}

   </div>

  </div>
 );
}