//Instead of writing Axios code everywhere 
// centralize it in one place 

import axios from "axios";    // is a js library used to send HTTP req

const API = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true    // true-> so that browser include cookies whaen making http req to your backend
});
export default API;