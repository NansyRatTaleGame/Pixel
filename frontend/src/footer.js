import React from "react";
import footer from "./footer.css"
import inst from './inst.png'
import discord from './discord.png'
import tictoc from './tictoc.png'

function Footer () {
    return(
        <>
        <div className="footer_nav">
            <div footer_nav_bar>
                    <ul className="footer_list">
                        <div className="coper">
                                 <p>©Pixel Kitty 2025.</p>
                        </div>
                       
                        <li><img src={inst} width={49} height={42}></img></li>
                        <li><img src={discord}  width={49} height={42} ></img></li>
                        <li> <img src={tictoc}  width={49} height={42}></img></li>
                    </ul>
                </div>
            </div>
        </>
      
    );
};

export default Footer;