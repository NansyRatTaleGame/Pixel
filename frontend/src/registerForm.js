import React from "react";  
import registerForm from './registerForm.css';



function RegisterForm (){




    return(
        <>
             <form className="register-form">
               <div class="frameforShadow"></div>
               <div class="inner-place-reg"> 
                <div className="inputs-reg">
                   
                         <h1>Registration</h1>
                   
                     <input className="name-input" type="text" placeholder="name"></input>
                     <input className="surname-input" type="text" placeholder="surname"></input>
                      <input className="email-input" type="email" placeholder="email"></input>
                       <input className="login-input" type="text" placeholder="login"></input>
                        <input className="password-input" type="text" placeholder="password"></input>
                             <div className="buttons">
                                <div className="agree-area">
                                         <input className="agree" type="checkbox"></input>
                                          <p>I agree with Temps</p>
                                </div>
                            
                     </div>    
                     
                </div>
                <button className="toRegister">Register</button>
               </div> 
              
        </form>
        
       
        </>

    );



}

export default RegisterForm;