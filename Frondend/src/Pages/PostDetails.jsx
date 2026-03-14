
import {useEffect,useState,useContext} from "react";
import {useParams,useNavigate} from "react-router-dom";
import api,{authHeader} from "../api/postApi";
import {AuthContext} from "../context/Context";
import "../styles/cards.css"
import "../styles/post.css"
export default function PostDetails(){

 const {id}=useParams();
 const [post,setPost]=useState(null);
 const {user}=useContext(AuthContext);
 const nav=useNavigate();

 useEffect(()=>{
  api.get("/"+id).then(res=>setPost(res.data));
  api.put("/view/"+id);
 },[]);

 if(!post) return "Loading";

 return(
 <>
  <div className="blog-paper">

   <h1>{post.title}</h1>
   <p>{post.content}</p>
   <b>By {post.authorName}</b>

   <div className="post-actions">

    <button
     className="like-btn"
     onClick={async()=>{
      if(!user) return nav("/login");
      const res = await api.put("/like/"+post._id,{},authHeader());
      setPost(res.data);
     }}>
     ❤️ {post.likes}
    </button>

    <p className="views">👁 {post.views}</p>

    {user?.user?._id === post.authorId && (
     <div className="owner-btns">
      <button onClick={()=>nav(`/edit/${post._id}`)}>Edit</button>

      <button onClick={async()=>{
       await api.delete("/"+post._id,authHeader());
       nav("/");
      }}>
       Delete
      </button>
     </div>
    )}

   </div>

  </div>
 </>
);
}