import React from "react";
import "./Projects.css";

const projects = [
  {
    id: "01",
    title: "Desktop Video Compressor",
    description:
      "Electron + FFmpeg app that crushes multi-gigabyte videos locally while preserving visual clarity.",
    tags: ["Electron", "FFmpeg", "JavaScript"],
    link: "https://github.com/AbdulRavoof-cool/video-compressor",
  },
  {
    id: "02",
    title: "Library Management System",
    description:
      "A simple software system to manage book records, track issued and returned books, and organize library data efficiently.",
    tags: ["Java", "C", "Management"],
    link: "https://github.com/AbdulRavoof-cool/library-management-system",
  },
];

const Projects = () => {
  return (
    <section className="projects-wrap">
      <h2 className="section-heading">
        <span>02.</span> Built Things
      </h2>
      <div className="project-list">
        {projects.map((p) => (
          <div key={p.id} className="spotlight-card">
            <span className="project-num">{p.id}</span>
            <div className="project-content">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="tags-row">
                {p.tags.map((t) => (
                  <span key={t} className="glow-tag">{t}</span>
                ))}
              </div>
            </div>
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="arrow-link"
              aria-label={`Open ${p.title} on GitHub`}
            >
              ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
