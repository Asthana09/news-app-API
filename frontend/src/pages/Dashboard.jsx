import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";


function Dashboard(){

    const [query, setQuery] = useState("");
    const [news, setNews] = useState([]);
    const [source, setSource] = useState("")
    //add navigation
    const navigate = useNavigate();

    //Protect Route 
    useEffect(()=>{
     const token = localStorage. getItem("token");

     if(!token){
        navigate("/")
     }
}, [navigate]);

    // Temp Fake Data
    const searchNews = async()=>{
        try{
           const token = localStorage.getItem("token");
           
           const res = await API.get(`/news/${query}`,{
            headers:{
                Authorization:token
            }
           });
               console.log(res.data); 

           setSource(res.data.source);
           setNews(res.data.data.articles || []);
        }catch (error){
            console.log(error.response?.data || error.message);
            alert("Error Fetching news");
        }
    };

    //Logout
    const handleLogout =()=>{
       localStorage.removeItem("token");
       navigate("/");
    };


    return(

       <div style={{textAlign:"center", marginTop:"50px"}}>
        <h2>Search News</h2>
        

        <button 
         style={{
        padding:"10px",
        margin:"4px",
        borderRadius:"7px",
        borderWidth:"1px"
         }}
         onClick={handleLogout}>Logout</button>

        <br/>
        <br/>

        <input
        style={place}
        placeholder="Search News..."
        type="text"
        value={query}
        onChange={(e)=>setQuery(e.target.value)}

        />

        <button 
         style={{
        padding:"10px",
        margin:"8px",
        borderRadius:"7px",
        borderWidth:"1px"
         }}
        onClick={searchNews}>Search</button>

        {source && (
            <p>Data Source : <strong>{source.toUpperCase()}</strong></p>
        )}

        <div style={{ marginTop: "30px" }}>
            {news.map((item, index)=>(
                <div key={index}  style={{ marginBottom: "10px" }}>
                   <h3>{item.title}</h3> 
                   <p>{item.description}</p>
                </div>
            ))}
        </div>
        </div>
    );
 
}
const place={
    borderWidth:"1px",
    borderRadius: "7px",
    margin:"4px",
    padding :"12px",
    width:"250px"
};
export default Dashboard;