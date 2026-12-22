import React from "react";
import "./Skills.css";

const skillsData = [
  { name: "Python", level: 85, category: "Programming" },
  { name: "Java", level: 80, category: "Programming" },
  { name: "C Language", level: 78, category: "Core" },
  { name: "CSS", level: 82, category: "Styling" },
  { name: "HTML", level: 88, category: "Web" },
];

const Skills = () => {
  return (
    <section className="skills-bento">
      <h2 className="section-heading">
        <span>01.</span> Skills
      </h2>
      <div className="bento-grid">
        {skillsData.map((skill) => (
          <div key={skill.name} className="bento-card">
            <div className="bento-top">
              <h3>{skill.name}</h3>
              <span className="bento-cat">{skill.category}</span>
            </div>
            <div className="bar-bg">
              <div
                className="bar-fill"
                style={{ width: `${skill.level}%` }}
              />
            </div>
            <span className="bar-percent">{skill.level}%</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
