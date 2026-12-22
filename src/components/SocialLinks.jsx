import React from "react";
import "./SocialLinks.css";

const SocialLinks = () => {
  return (
    <div className="hero-terminal">
      <div className="terminal-bar">
        <span className="dot red" />
        <span className="dot yellow" />
        <span className="dot green" />
        <span className="terminal-title">portfolio@sreenidhi:~</span>
      </div>
      <div className="terminal-body">
        <p className="about-desc">
          I'm just someone who's genuinely interested in making new software
          stuff — exploring ideas, writing code, and building useful tools from
          scratch.
        </p>

        <div className="cli-links">
          <a
            href="https://github.com/AbdulRavoof-cool"
            target="_blank"
            rel="noopener noreferrer"
            className="cli-btn"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/abdul-ravoof-870326383/"
            target="_blank"
            rel="noopener noreferrer"
            className="cli-btn linkedin"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
};

export default SocialLinks;
