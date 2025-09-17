import React from "react";
import main from "./main.css";
import pinkMobile from "./pinkMobile.png";

function Main(){
    return (
        <>
        <div className="main">
            <div className="textContainer">
                 <h1>Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</h1>
                 <p>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean 
                    commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis
                     parturient montes, nascetur ridiculus mus. Donec quam felis, 
                     ultricies nec, pellentesque eu, pretium</p>
            </div>
           < div className="imageContainer">
             <img src={pinkMobile}   alt="Mobile" className="mobileImage" height={368} width={297}/>
           </div>
               
            </div>
        
        </>
    );
}

export default Main;