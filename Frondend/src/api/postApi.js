import axios from "axios";

const api = axios.create({
 baseURL:"http://localhost:5000/api/posts"
});

export const authHeader=()=>({
 headers:{Authorization:JSON.parse(localStorage.getItem("user"))?.token}
});

export default api;