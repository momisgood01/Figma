import React, { useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import CourseCss from './Course.css';
import course1 from "../assets/course1.jpg";
import course2 from "../assets/course2.png";
import course3 from '../assets/course3.png';

function Course() {
  return (
    <section>
      <div className="course mt-5 ">
        <div className="container course-text text-white  mb-5 pt-5">
          <h1>Our Popular Courses</h1>
          <p>
            Discover our most sought-after courses, carefully curated to meet
            the 
            demand of today’s learners. Dive into engaging content crafted for{" "}
            
            success in every step of your educational journey
          </p>
        </div>

        <div className="container course-box d-flex flex-wrap justify-content-center text-center gap-5">
          <div className=" course-image-circle1 text-center">
            <img className="p-3 course-imag1" src={course1} />

            <h3>Course TItle</h3>
            <p className="">
              Lorem Ipsum is simply <br />
              dummy text of the printing <br /> and typesetting industry.{" "}
            </p>
            <button  className="project-btn w-50 mb-3 mt-3">View Project</button>
          </div>
          
          

          
          <div className=" course-image-circle2 ">
            <div className=" course-image text-center">
              <img className="course-imag2 p-3" src={course2} />
              <h3>Course TItle</h3>
              <p className="">
                Lorem Ipsum is simply <br />
                dummy text of the printing <br /> and typesetting industry.{" "}
              </p>
              <button  className="project-btn w-50 mb-3 mt-3">View Project</button>
            </div>
          </div>
          
          
          
          <div className=" course-image-circle3">
            <div className=" course-image text-center">
              <img className="p-3 course-imag3" src={course3} />

              <h3>Course TItle</h3>
              <p className="text-lead">
                Lorem Ipsum is simply <br />
                dummy text of the printing <br /> and typesetting industry.{" "}
              </p>
              <button className="project-btn w-50 mb-3 mt-3">
                View Project
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Course;
