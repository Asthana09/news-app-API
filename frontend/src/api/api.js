//Instead of writing Axios code everywhere 
// centralize it in one place 

import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});
export default API;