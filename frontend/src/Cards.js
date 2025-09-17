import React from "react";
import "./cards.css";
import cat_in_home from './cat_in_home.png';
import donat from './donat.png';
import catApple from './catApple.png';

function Cards (){
    return(
        <div className="cards">
            <div className="card-1">
                <div className="image-container"  >
                     <img src={cat_in_home} alt="Card Image"   width={176} height={176}  />
                </div>
               
                <p>Lorem ipsum dolor sit amet, consectetuer adipiscing </p>  
            </div>  
              <div className="card-2">
                <div image-container>
                     <img src={donat} alt="Card Image" width={186} height={186} />
                </div>
               
                <p>Lorem ipsum dolor sit amet, consectetuer adipiscing </p>  
            </div>  
              <div className="card-3">
                <div image-container><img src={catApple} alt="Card Image" width={186} height={186} />
                </div>
                
                <p>Lorem ipsum dolor sit amet, consectetuer adipiscing </p>  
            </div>  
        </div>
    )
}

export default Cards;