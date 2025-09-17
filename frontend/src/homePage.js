import "./homePage.css";
import React from "react";
import Header from "./header";
import Banner from "./banner";
import Cards from "./Cards";
import Main from "./main";
import Grids from "./grids";
import Footer from "./footer";
import LoginForm from "./loginForm";
import { useState } from "react";


function HomePage() {


  
  return (


    <div className="home-container">
      <Header />
      <Banner />
      <Cards />
      <Main />  
      <Grids />
      <Footer/>
    </div>
  );
}



export default HomePage;