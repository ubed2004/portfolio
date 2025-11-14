import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

const devImg = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM2ZrcjVocWZ6ZGM1dzJsb250N3RrM2xkZjh2Z2F3M2J6cG41YW16ZCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/VTtANKl0beDFQRLDTh/giphy.gif";


function Home() {
  return (
    <section className="home-section">
      <div className="home-container">

        {/* HERO LEFT */}
        <div className="hero-left">
         

          <h1 className="hero-title">
           Hello  I'm  Ubed Syed,  
          
          </h1>

         <p className="hero-description">
  I'm <strong>Ubed Syed</strong>, a full-stack developer who builds scalable,
  secure, and performance-driven web applications. With experience in React,
  Node.js, Express, PostgreSQL, and MongoDB .
</p>


          <div className="cta-row">
            <Link to="/projects" className="cta-primary">
              View My Projects →
            </Link>
            
          </div>

          {/* TECH STACK */}
          <div className="tech-stack">
            <p>Tech Stack:</p>
            <div className="tech-icons">
              <span>🟨 JavaScript</span>
               <span>⚛ React.js</span>
              <span>🟩 Node.js & Express.js</span>
              <span>🗃 PostgreSQL & MongoDB</span>
              <span>🎨 HTML & CSS</span>
              <span>⚙ GitHub</span>
            </div>
          </div>
        </div>

        {/* HERO RIGHT IMAGE */}
        <div className="hero-right">
          <img src={devImg} className="hero-img" alt="Developer" />
        </div>

      </div>

      {/* NEW FLOATING SHAPES */}
      <div className="floating-elements">
        <div className="float-circle one"></div>
        <div className="float-circle two"></div>
      </div>
    </section>
  );
}

export default Home;
