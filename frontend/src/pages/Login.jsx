import { useState } from "react";     //usestate let the component store and update data 
import API from "../api/api";        // use to communicate with backend 
import { useNavigate } from "react-router-dom";  // use to change the path in the frontend 



function Login(){               // react component-named login

    const[email, setEmail] = useState("");      // create state variable named email    
    const[password, setPassword] = useState("");    //
    //add navigate
    const navigate = useNavigate();


    const handleLogin = async()=>{
        try{
            const res = await API.post("/auth/login",{
                email,
                password
            });
            // //save token
            // // here localstorage is web browser feature store the token send by backend to stay logged in 
            // localStorage.setItem("token", res.data.token); //res.data.token-> jwt token returned by backend after a successful login

            alert("Login Sucsessful");

            navigate("/dashboard");

        }catch(err){
            console.log(err.response?.data || err.message);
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