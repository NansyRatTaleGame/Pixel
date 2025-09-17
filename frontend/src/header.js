import React, { createContext, use, useContext } from "react";
import "./homePage.css";
import logo from "./logo.png";
import "./header.css";
import { useState } from "react";
import ClosingArea from "./closingArea";
import RegisterForm from "./registerForm";




function Header() {
 

  const [showLoginForm, setShowLoginForm] = useState(false);
  

  const handleButtonClick = () => {
    setShowLoginForm(true);
    console.log('Кнопка нажата')
    
  };
   
  

  return (
    <div className="header">
        <div className="logoContainer"> 
            <img src={logo} alt="Logo" className="logo" height={307} width={545}/>
        </div>
             
<a class="anchor" name="nav-6"></a>
<section class="nav-6">
  <nav>
    <a class="item" href="#nav-6">
      <div class="linktext"> <p>Home</p></div>
    </a>
    <a class="item" href="#nav-6">
      <div class="linktext"><p>About</p></div>
    </a>
    <a class="item" href="#nav-6">
      <div class="linktext" onClick={handleButtonClick} ><p>Log in</p></div>
    </a>
  
    </nav>
    

   {showLoginForm &&  <ClosingArea/>}
    </section>
    </div>
  );
}

export default Header;