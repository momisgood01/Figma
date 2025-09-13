
import React, { useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import online10 from '../assets/10konline .png';
import online50 from '../assets/50+ online courses.png'
import play from '../assets/play.png';
import hero from  '../assets/man.png';
import HeroCss from './Hero.css';

function Hero() {
  return (
    <>

    <div className="container hero-container d-sm-flex align-items-center justify-content-between gap-5 mt-5">
      <div className="hero-text text-center text-sm-start">
        <h1 className="mb-3 "> Discover your <br />skill in a new  and unique way </h1>
        <p className="mb-5">
          Explore a transformative approach to skill development on our online 
          learning platform. Uncover a new realm of learning experiences and 
          elevate your expertise in unique ways
        </p>
        <div className="buttons-hero mb-5">
          <button className="hero-btn2">Enroll Now</button>
          <button className="hero-btn1"><img className="play" src={play} alt="play" /></button>
          <h5 className="mt-3">Whats Afica</h5>
        </div>
      </div>

      {/* hero image */}
      
      <div className="hero-image mb-3">
         <div className="blur">
            <div className="circle">
            <img className="online10" src={online10} alt="10konline" />
            <img className="hero-man" src={hero} alt="hero-man" />
            <img className="online50" src={online50} alt="online50" />
         </div>
         </div>
          
      </div>
    </div>
    </>
  );
}

export default Hero;
