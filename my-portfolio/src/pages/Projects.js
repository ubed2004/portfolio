import React, { useState } from "react";
import "./Projects.css";

function Projects() {
  const [projects, setProjects] = useState([
    {
      title: "Hostel and Mess Management",
      desc: `A comprehensive platform for students and higher officials to streamline communication and updates. 
Integrated JWT-based authentication for security. 
Features a mess menu management system, supports hostel-specific notices, and organizes students by hostel.`,
      tech: ["PostgresSQL", "Express.js", "React.js", "Node.js","JWT" ],

      github: `https://github.com/${process.env.REACT_APP_GITHUB_HOSTEL}` || "#",// GitHub link mentioned in resume [cite: 18]
      highlight: true,
    },

    {
     title: "GetMeRiceBag",
      desc: `A niche e-commerce platform streamlining the supply chain for rice bags. 
Implemented JWT-based authentication. 
Ensured secure transaction processing and responsive design with React.`,
      tech: ["MongoDB", "ExpressJs", "ReactJs", "NodeJs","JWT"],
       github: `https://github.com/${process.env.REACT_APP_GITHUB_ECOMMERCE}` || "#", // GitHub link mentioned in resume [cite: 26]
      highlight: true,
    },
  ]);

  // Add project dynamically
  const addProject = () => {
    const newProj = {
      title: "New Project",
      desc: "Describe your new project here.",
      tech: ["Tech 1", "Tech 2"],
      demo: "#",
      github: "#",
      highlight: false,
    };
    setProjects([...projects, newProj]);
  };

  // Remove last project
  const removeProject = () => {
    setProjects(projects.slice(0, -1));
  };

  return (
    <section className="projects-section">
      <h2 className="projects-title">🚀 Personal Projects</h2>
      <p className="projects-subtitle">
        A collection of my personal projects demonstrating my skills in full-stack web development.
      </p>

      <div className="projects-container">
        {projects.map((p, i) => (
          <div
            className={`project-card ${p.highlight ? "highlight" : ""}`}
            key={i}
          >
            <div className="project-content">
              <h3>{p.title}</h3>
              <p>{p.desc}</p>

              <div className="tech-stack">
                {p.tech.map((t, idx) => (
                  <span key={idx} className="tech-item">
                    {t}
                  </span>
                ))}
              </div>

              <div className="project-links">
                
                <a href={p.github} target="_blank" rel="noopener noreferrer">
                  💻 GitHub
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

    

      {/* Technical Skills Section */}
      <div className="resume-section">
        <h2 className="projects-title">💡 Technical Skills & Interests</h2>
        <div className="resume-content">
          <p><strong>Languages:</strong> C, C++, Assembly Language, HTML, CSS, JavaScript</p>
          <p><strong>Developer Tools:</strong> VSCode, Git, GitHub, Node.js, MongoDB, Postman</p>
          <p><strong>Frameworks & Libraries:</strong> React.js, Tailwind CSS, Express.js</p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
