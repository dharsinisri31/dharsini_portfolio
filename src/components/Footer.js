import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import { FaCode } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand" onClick={scrollToTop}>
          <FaCode className="footer-logo-icon" />
          <span>Dharsini Sri V S</span>
        </div>

        <p className="footer-tagline">
          AI & Data Science | MERN Stack Developer | Problem Solver
        </p>

        <div className="footer-socials">
          <a href="https://linkedin.com/in/dharsinisri" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FiLinkedin size={20} />
          </a>
          <a href="https://github.com/dharsinisri" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <FiGithub size={20} />
          </a>
          <a href="mailto:dharsinisri2007@gmail.com" aria-label="Email">
            <FiMail size={20} />
          </a>
        </div>

        <div className="footer-divider" />

        <p className="footer-copy">
          Built with <FiHeart size={12} className="heart" /> by Dharsini Sri &nbsp;·&nbsp; MERN Stack &nbsp;·&nbsp; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
