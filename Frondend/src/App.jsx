import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Navbar from './Componant/Navbar';
import Landing from './Pages/Landing';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import CreatePost from './Pages/CreatePost';
import PostDetails from './Pages/PostDetails';
import Dashboard from './Pages/Dashboards';
import EditPost from './Pages/EditPost';
import Footer from './Componant/Footer';
import "./styles/animations.css"
export default function App() {
  return (
     <BrowserRouter>
   <Navbar/>
   <Routes>
    <Route path="/" element={<Landing/>}/>
    <Route path="/login" element={<Login/>}/>
    <Route path="/signup" element={<Signup/>}/>
    <Route path="/create" element={<CreatePost/>}/>
<Route path="/post/:id" element={<PostDetails/>}/>
<Route path="/dashboard" element={<Dashboard/>}/>
<Route path="/edit/:id" element={<EditPost/>}/>

   </Routes>
    <Footer/>
  </BrowserRouter>
  )
}
