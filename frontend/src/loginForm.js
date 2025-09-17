import React from "react";  
import loginForm from './loginForm.css'
import { useState } from "react";
import RegisterForm from "./registerForm";



    


function LoginForm (){


     
    const [showRegisterForm, setShowRegisterForm] = useState(false);
     const ButtonClick = () =>{
     setShowRegisterForm(true)
     
      };
     if (showRegisterForm) {
    
      return <RegisterForm/>
   
  };

     
    return(
        <>
             <form className="autorize-form">
               <div class="frame"></div>
               <div class="inner-place"> 
                <div className="inputs">
                   
                         <h1>Autorization</h1>
                   
                     <input className="login" type="login" placeholder="login"></input>
                     <input className="pass" type="password" placeholder="password"></input>
                     <div className="buttons">
                             <button className="toRegister" onClick={ButtonClick}>Register</button>
                             <button className="signIn">Sign in</button>
                     </div>    
                    
                </div>
               </div> 
             
              {showRegisterForm &&  <RegisterForm/>}
        </form>
        
       
        </>

    );

};


export default LoginForm;

