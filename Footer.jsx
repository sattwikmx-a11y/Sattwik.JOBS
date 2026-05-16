import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="text-gradient">Sattwik.</span>JOBS
          </Link>
          <p style={{ marginTop: 'var(--spacing-md)', fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
            Empowering the next generation of tech talent with structured roadmap, job opportunities, and comprehensive interview preparation.
          </p>
        </div>
        
        <div className="footer-links">
          <h4>Platform</h4>
          <Link to="/jobs">Job Portal</Link>
          <Link to="/dsa">DSA Sheet</Link>
          <Link to="/prep">Prep Hub</Link>
          <Link to="/companies">Company Guides</Link>
        </div>
        
        <div className="footer-links">
          <h4>Support</h4>
          <Link to="/contact">Contact Us</Link>
          <a href="mailto:sattwikmx@gmail.com">sattwikmx@gmail.com</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
        
        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="flex gap-md" style={{ marginTop: 'var(--spacing-md)' }}>
            <a href="#" className="social-icon"><FaLinkedin /></a>
            <a href="#" className="social-icon"><FaTwitter /></a>
            <a href="#" className="social-icon"><FaGithub /></a>
            <a href="mailto:sattwikmx@gmail.com" className="social-icon"><FaEnvelope /></a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom container">
        <p>&copy; {new Date().getFullYear()} Sattwik.JOBS. All rights reserved.</p>
        <p>Built with ❤️ for tech aspirants.</p>
      </div>
    </footer>
  );
};

export default Footer;
