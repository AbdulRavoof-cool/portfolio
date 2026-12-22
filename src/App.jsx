import React, { useState } from "react";
import SocialLinks from "./components/SocialLinks";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("home");

  const tabs = [
    { id: "home", label: "Home" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact Me" },
  ];

  return (
    <div className="app">
      {/* Floating Bubble Navigation Bar */}
      <nav className="bubble-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`bubble-tab ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="main-content">
        {activeTab === "home" && (
          <header className="hero-section">
            <h1 className="hero-title">
              Hi, I am <span className="gradient-name">Abdul Ravoof</span>
            </h1>
            <p className="hero-subtitle">B.Tech CSE-AIML Student &amp; Developer</p>
            <SocialLinks />
          </header>
        )}

        {activeTab === "skills" && <Skills />}
        {activeTab === "projects" && <Projects />}
        {activeTab === "contact" && <Contact />}
      </main>
    </div>
  );
}

export default App;
