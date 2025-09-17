import React from "react";
import "./banner.css";
import cat from './cat.png';

function Banner() {
  return (
    <>
    <div className="cat-image-container">
      <img src={cat} alt="Cat" className="cat-image" />
    </div>
     <div className="banner-container">
       </div>
     <div className="banner">
      <div className="banner-content">
        <h1 className="banner-title">Welcome</h1>
       </div>
      </div>
     
      
    
    </>
   
  );
}

export default Banner; 