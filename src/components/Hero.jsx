import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import heroImage from '../assets/hero.png';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="hero-greeting">Hi, I am</p>
          <h1 className="hero-name">Vivek Sirgapur</h1>
          <h2 className="hero-title gradient-text">Full Stack Developer</h2>
          <p className="hero-description">
            I craft responsive, high-performance web applications with a focus on premium aesthetics and seamless user experiences. Specializing in React, Spring Boot, and modern design principles.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={20} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>
        </div>
        <div className="hero-image-wrapper glass-panel">
          <div className="hero-image-glow"></div>
          <img src={heroImage} alt="Abstract 3D coding concept" className="hero-image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
