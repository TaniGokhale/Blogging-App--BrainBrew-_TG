import {useContext,useEffect,useState} from "react";
import {useNavigate} from "react-router-dom";
import {AuthContext} from "../context/Context";
import api from "../api/postApi";
import "../styles/landing.css";
import "../styles/layout.css"

export default function Landing(){

 const {user} = useContext(AuthContext);
 const nav = useNavigate();
 const [posts,setPosts]=useState([]);

 useEffect(()=>{
  api.get("/").then(res=>setPosts(res.data));
 },[]);

 return(
  <div>

   {/* HERO SECTION */}
   <div className="landing">
    <div className="hero">

     <h1>BrainBrew</h1>
     <p>Brew your thoughts into powerful blogs ☕</p>

     <div className="buttons">

      {!user && (
       <>
        <button onClick={()=>nav("/login")} className="loginBtn">
         Login
        </button>

        <button onClick={()=>nav("/signup")} className="signupBtn">
         Signup
        </button>
       </>
      )}

      <button
       className="createBtn"
       onClick={()=> user ? nav("/create") : nav("/signup")}
      >
       Create Blog
      </button>

     </div>
    </div>
   </div>

   {/* POSTS SECTION */}
   <div className="cards">

    {posts.length===0 && <h2 style={{textAlign:"center"}}>No Blogs Yet</h2>}

    {posts.map(p=>(
     <div key={p._id} className="card" onClick={()=>nav(`/post/${p._id}`)}>
      <h3>{p.title}</h3>
      <p>{p.content.slice(0,120)}...</p>

      <div className="stats">
       ❤️ {p.likes} | 👁 {p.views}
      </div>

      <small>By {p.authorName}</small>
     </div>
    ))}

   </div>

  </div>
 );
}