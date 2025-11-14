import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about-section">
      <div className="about-container">
        <h2 className="about-title">About Me</h2>

        <p className="about-intro">
          Hi 👋, I'm <span className="highlight">Ubed Syed</span> — a
          passionate <strong>Fullstack Developer</strong> and
          <strong> B.Tech student at MNNIT Allahabad</strong>, driven by the
          goal of building clean, efficient, and impactful digital experiences.
        </p>

        <div className="about-content">
          
          {/* ABOUT TEXT */}
          <div className="about-text">
            <p>
              I enjoy building complete web applications from the ground up.
              My technical expertise includes using <strong>React.js</strong> for the
              frontend, and <strong>Node.js</strong> with <strong>Express.js</strong> for the backend.
              With a background in Electronics & Communication Engineering,
              I bring a strong analytical approach to problem-solving.
            </p>

            <p>
              I’ve developed full-stack projects like a 
              <strong> Hostel and Mess Management</strong> platform and a
              <strong> niche e-commerce site "GetMeRiceBag"</strong>.
              In these projects, I implemented secure <strong>JWT-based authentication</strong>,
              built robust API endpoints, and worked with both
              <strong> PostgreSQL</strong> and <strong>MongoDB</strong> databases.
            </p>

            <p>
              Outside of coding, I love mentoring juniors, contributing to tech events,
              and participating in hackathons. I aim to grow into a well-rounded 
              developer who builds tools that simplify real-world problems.
            </p>
          </div>

          {/* INFO CARDS */}
          <div className="about-boxes">

            <div className="info-box">
              <h3>🎓 Education</h3>
              <p>
                B.Tech in Electronics & Communication Engineering  
                <br /><strong>MNNIT Allahabad (2022–2026)</strong>  
                <br />CGPA: 8.19
              </p>
            </div>

            <div className="info-box">
              <h3>💡 Technical Skills</h3>
              <p>
                React , JavaScript , C , C++ , HTML , CSS , Node.js , Express.js  
                <br />MongoDB , Git
              </p>
            </div>

            <div className="info-box">
              <h3>🚀 Projects</h3>
              <p>
                GetMeRiceBag <br />
                Hostel and Mess Management  
                <br />API Integration · Auth Systems · Cloud (Cloudinary)
              </p>
            </div>

            <div className="info-box">
              <h3>🏅 Achievements</h3>
              <p>
                Knight in LeetCode 
                <br />Top 10 in Codotron, Avishkar 2024
              </p>
            </div>

            <div className="info-box">
              <h3>📌 Roles</h3>
              <p>
                PR Team, Udbhav Event (2023) <br />
                Connected with startups and promoted the event.
              </p>
            </div>

            <div className="info-box">
              <h3>🌟 Interests</h3>
              <p>
                Web Development <br />
                DSA <br />
                Problem Solving
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
