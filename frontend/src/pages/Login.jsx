import { useState } from "react";
import API from "../api/api"; 
import { useNavigate } from "react-router-dom";



function Login(){

    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    //add navigate
    const navigate = useNavigate();


    const handleLogin = async()=>{
        try{
            const res = await API.post("/auth/login",{
                email,
                password
            });


            //save token
            localStorage.setItem("token", res.data.token);

            alert("Login Sucsessful");

            navigate("/dashboard");

        }catch(err){
            alert("Login failed");
        }
    };

    return(
        
       <div style={{textAlign:"center", marginTop:"80px"}}>
        <h2>Login</h2>


        <input 
         style={place}
         type="email"
         placeholder="Enter Email"
         onChange={(e) => setEmail(e.target.value)}
         >
        </input>
        <br></br>


        <input
        style={place}
        type="password"
        placeholder="Enter Password"
        onChange={(e)=> setPassword(e.target.value)}
        >
        </input>
        <br></br>

        
        <button 
        onClick={handleLogin}
        style={{
            padding:"10px",
             margin:"8px",
             borderRadius:"7px",
             borderWidth:"1px"
             }}>
                Login</button>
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

export default Login;