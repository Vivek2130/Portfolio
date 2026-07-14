import React from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const projectsList = [
    {
      title: 'Smart Classroom Q&A',
      description: 'A real-time question and answer platform for classrooms. Enables seamless interaction between students and teachers with secure JWT authentication and WebSockets.',
      tech: ['React', 'Spring Boot', 'WebSockets', 'Oracle DB'],
      github: 'https://github.com/Vivek2130/Q-A-System',
      live: '#'
    },
    {
      title: 'Split Expense Tracker',
      description: 'A web application that allows users to easily split bills with friends, track balances, and manage group expenses efficiently.',
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/sumitpatil2311/Split-Expense',
      live: '#'
    },
    {
      title: 'AI Image Generator',
      description: 'An AI-powered tool that generates hyper-realistic images from text prompts using advanced Diffusion models.',
      tech: ['Python', 'Flask', 'React', 'Stable Diffusion'],
      github: '#',
      live: '#'
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <div className="projects-grid">
          {projectsList.map((project, index) => (
            <div key={index} className="project-card glass-panel">
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((t, i) => (
                    <span key={i} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
              <div className="project-links">
                <a href={project.github} className="project-link" aria-label="GitHub Repository">
                  <FaGithub size={22} />
                  <span>Code</span>
                </a>
                <a href={project.live} className="project-link" aria-label="Live Demo">
                  <ExternalLink size={22} />
                  <span>Live</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
