import React from "react";
import "./Education.css";

function Education() {
  return (
    <section className="education-section">
      <div className="education-container">

        <h2 className="education-title">My Education</h2>
        <p className="education-intro">
          A timeline of my academic milestones and achievements.
        </p>

        <div className="timeline">

          {/* MNNIT */}
          <div className="timeline-item">
            <div className="timeline-dot"></div>

            <div className="timeline-box">
              <h3>B.Tech in Electronics & Communication Engineering</h3>

              <p className="year">2022 – 2026</p>
              <p className="school">MNNIT Allahabad</p>

              <p className="grade">CGPA: <strong>8.19</strong></p>

              
            </div>
          </div>

          {/* 12th */}
          <div className="timeline-item">
            <div className="timeline-dot"></div>

            <div className="timeline-box">
              <h3>Higher Secondary (PCM)</h3>

              <p className="year">2020 – 2022</p>
              <p className="school">Sri Chaitanya Junior College</p>

              <p className="grade">Percentage: <strong>98.8%</strong></p>

             
            </div>
          </div>

          {/* 10th */}
          <div className="timeline-item">
            <div className="timeline-dot"></div>

            <div className="timeline-box">
              <h3>Secondary School</h3>

              <p className="year">2019 - 2020</p>
              <p className="school">Prerana High School</p>

              <p className="grade">CGPA <strong>10</strong></p>

             
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Education;
