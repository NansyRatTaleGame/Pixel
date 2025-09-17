import React from "react";
import grids from "./grids.css";
import milk from "./milk.png";
import buttonPicture from "./buttonPicture.png"
import pincComputer  from "./pincComputer.png"
import psp from "./psp.png"
function Grids (){
    return (
         <>

<div className="grid-container" >
    <div class="parent">
            <div class="div1">
                <div class="imageContainer">
                <img src={milk} alt="Group-1" width={400} height={450}  />
                <button class="buttonStart" role="button">
                    <img src={buttonPicture}></img>
                </button>
                </div>
            </div>
            <div class="parent2">
            <div class="div2">
                <div class="imageContainer2">
                 <img src={pincComputer} width={310} height={295}></img>     
                </div>
              <p className="withComp">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>

            </div>

            <div class="div3">
                <p className="withPsp">Lorem ipsum dolor sit amet, consectetuer adipiscing elit.</p>
             <div class="imageContainer3">
                <img src={psp} width={310} height={295}></img> 
             </div>
                
            </div>
            </div>
            
        </div>
    </div> 
       </>

    )    
    }
      
     
    export default Grids;