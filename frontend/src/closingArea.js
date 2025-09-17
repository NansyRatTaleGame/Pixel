import closingArea from './closingArea.css'
import React from 'react'
import LoginForm from './loginForm';
import { useState } from 'react';




function ClosingArea (){


  const [hiddenLoginForm, setHiddenLoginForm] = useState(true);
  const [key, setKey] = useState(0);
 
   const clickOnArea = () => {
     setHiddenLoginForm(false);
     window.location.reload();
     console.log('Область')
   }


   
   if (!hiddenLoginForm) {
    return null; 
   
  };
  
   
    
    return (
        <>
       
        <LoginForm/>   
        <div key={key} className='area' onClick={clickOnArea}>
        
        </div>

        </>
        
    )
}

export default ClosingArea;