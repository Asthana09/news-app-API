import { useState } from "react";
import API from "../api/api";

function Register(){

    const [name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");


    //handleRegister
    const handleRegister = async()=>{
        try{
            const res = await API.post("/auth/register",{
                name,
                email,
                password
            });

            alert("Register Sucessfully");
            console.log(res.data);
        }catch(err){
            console.log(err.response?.data || err.message);
            alert("Error registering");
        }
    };



 return(
    <div style={{textAlign:"center", marginTop:"80px"}}>
    <h2>Register</h2>

      <input
      style={place}
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <br />


    <input
        style={place}
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />
      <br />


     <input
     style={place}
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />
      <br />


   <button  
   onClick={handleRegister}
   style={{
        padding:"10px",
        margin:"8px",
        borderRadius:"7px",
        borderWidth:"1px"
         }}>
         Register</button>
    </div>
 )


}

const place={
    borderWidth:"1px",
    borderRadius: "7px",
    margin:"4px",
    padding :"12px",
    width:"250px"
};

export default Register;