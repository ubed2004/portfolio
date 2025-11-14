import React from "react";
import "./Coding.css";

function Coding() {
  // Static (read-only) grouped skills
  const skillGroups = {
    Languages: ["C", "C++", "SQL", "JavaScript"],
    Frontend: ["HTML", "CSS", "React"],
    Tools: ["Git", "VS Code", "Node.js", "Postman"],
    "CS Core": ["Data Structures", "Algorithms"],
  };

  // Static profiles (only the ones you requested)
  const profiles = [
    { name: "LeetCode", link: "https://leetcode.com/u/Syed_Ubed_1053/" },
    { name: "GeeksforGeeks", link: "https://www.geeksforgeeks.org/user/sdubexenh/" },
  ];

  return (
    <section className="coding-section">
      <div className="coding-container">
        <h2 className="coding-title">Coding Skills & Profiles</h2>
        <p className="coding-intro">
          Here are the technologies I work with and the platforms where I practice daily.
        </p>

        {/* SKILLS */}
        {Object.keys(skillGroups).map((group) => (
          <div key={group}>
            <h3 className="subheading">📌 {group}</h3>
            <div className="skills-grid">
              {skillGroups[group].map((skill, idx) => (
                <div key={idx} className="skill-card">
                  {skill}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* PROFILES */}
        <h3 className="subheading">🌐 Coding Profiles</h3>
        <div className="profiles-grid">
          {profiles.map((profile, i) => (
            <div key={i} className="profile-card">
              <a href={profile.link} target="_blank" rel="noopener noreferrer" className="profile-link">
                {profile.name}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Coding;
