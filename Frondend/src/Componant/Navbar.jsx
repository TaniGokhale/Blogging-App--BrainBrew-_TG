import "../styles/navbar.css";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/Context";

import {useNavigate} from "react-router-dom";
// const nav = useNavigate();
export default function Navbar(){
    const {user,logout}=useContext(AuthContext);
 return(
  <nav className="nav">
   <h2>   <Link to="/" className="logo">
     BrainBrew
   </Link>
</h2>
   <div className="leftnav">
      
{user ? (
 <>
   <Link to="/dashboard">Profile</Link>
   <button onClick={logout}>Logout</button>
 </>
):(
 <>
  <Link to="/login">Login</Link>
  <Link to="/signup">Signup</Link>
 </>
)}


   </div>
  </nav>
 );
}
