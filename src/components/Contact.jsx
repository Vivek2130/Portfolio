import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <h2 className="section-title">
          Get in <span className="gradient-text">Touch</span>
        </h2>
        <div className="contact-content">
          <div className="contact-info glass-panel">
            <h3>Let's build something great together.</h3>
            <p className="contact-subtitle">
              I'm open to freelance opportunities and full-time roles. If you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="info-items">
              <div className="info-item">
                <div className="info-icon">
                  <Mail size={24} />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>sirgapurvivek@gmail.com</p>
                </div>
              </div>
              <div className="info-item">
                <div className="info-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>Bengaluru, Karnataka</p>
                </div>
              </div>
            </div>
          </div>

          <form className="contact-form glass-panel" onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <input type="text" id="name" placeholder=" " required />
              <label htmlFor="name">Your Name</label>
            </div>
            
            <div className="form-group">
              <input type="email" id="email" placeholder=" " required />
              <label htmlFor="email">Your Email</label>
            </div>
            
            <div className="form-group">
              <textarea id="message" rows="5" placeholder=" " required></textarea>
              <label htmlFor="message">Your Message</label>
            </div>
            
            <button type="submit" className="btn btn-primary submit-btn">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
      
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Vivek Sirgapur. Designed with passion.</p>
      </footer>
    </section>
  );
};

export default Contact;
