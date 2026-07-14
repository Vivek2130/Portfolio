import React from 'react';
import './About.css';
import { Monitor, Server, Database, Smartphone } from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'Frontend', icon: <Monitor size={32} />, tech: 'React, HTML, CSS, Tailwind, Vanilla CSS, JavaScript' },
    { name: 'Backend', icon: <Server size={32} />, tech: 'Spring Boot, Node.js, Express' },
    { name: 'Database', icon: <Database size={32} />, tech: 'MySQL, MongoDB' },
    { name: 'Mobile/Responsive', icon: <Smartphone size={32} />, tech: 'React Native, Mobile-First Web' },
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <h2 className="section-title">
          About <span className="gradient-text">Me</span>
        </h2>
        <div className="about-content">
          <div className="about-text glass-panel">
            <p>
              I am a passionate Full Stack Developer with a strong foundation in modern web technologies. My journey began with a curiosity about how the web works, leading me to build end-to-end applications that solve real-world problems.
            </p>
            <p>
              With expertise in backend architecture (like Java Spring Boot) and front-end wizardry (React & Vite), I bridge the gap between design and robust functionality. I love learning new tools, optimizing performance, and crafting beautiful user interfaces.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card glass-panel">
                <div className="skill-icon">{skill.icon}</div>
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-tech">{skill.tech}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
