import { useState } from 'react'; 
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import { Route, Routes } from 'react-router-dom';


function App() {
 
  return(
    //Routes container for routes
    <Routes>  
    {/* // Route one page mapping  */}
   <Route path="/" element = {<Login/>} />   
   <Route path="/register"  element = {<Register/>} />
   <Route path ="/dashboard" element ={<Dashboard/>}/>
    </Routes>
  );
}


export default App;
