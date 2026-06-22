import React, { useEffect, useState } from 'react';
import { FiDownload, FiArrowDown, FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaBrain } from 'react-icons/fa';
import './Home.css';

const roles = [
  'AI & Data Science Student',
  'MERN Stack Developer',
  'Machine Learning Enthusiast',
  'LeetCode Problem Solver',
];

export default function Home() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    let timeout;
    const current = roles[roleIdx];
    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
      } else {
        timeout = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
      } else {
        setRoleIdx((prev) => (prev + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIdx]);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/Dharsini_Resume.pdf';
    link.download = 'Dharsini_Sri_Resume.pdf';
    link.click();
  };

  return (
    <div className="home-wrapper">
      {/* Floating orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="home-content container">
        <div className="home-badge">
          <FaBrain className="badge-icon" />
          <span>AI & Data Science</span>
        </div>

        <h1 className="home-name">
          Hi, I'm <br />
          <span className="name-highlight">Dharsini Sri V S</span>
        </h1>

        <div className="typewriter-row">
          <span className="typewriter-text">{displayed}</span>
          <span className="cursor-blink">|</span>
        </div>

        <p className="home-desc">
          Passionate about building intelligent systems and full-stack applications. 
          Currently pursuing B.Tech in AI & Data Science at Kongu Engineering College, 
          with 200+ LeetCode problems solved and hands-on project experience.
        </p>

        <div className="home-actions">
          <button className="btn-primary" onClick={handleDownload}>
            <FiDownload size={18} />
            Download Resume
          </button>
          <a
            href="#contact"
            className="btn-outline"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Get In Touch
          </a>
        </div>

        <div className="social-row">
          <a
            href="https://linkedin.com/in/dharsinisri"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={20} />
            <span>LinkedIn</span>
          </a>
          <a
            href="https://github.com/dharsinisri"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="GitHub"
          >
            <FiGithub size={20} />
            <span>GitHub</span>
          </a>
        </div>

        <div className="scroll-indicator" onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>
          <span>Scroll Down</span>
          <FiArrowDown className="arrow-bounce" />
        </div>
      </div>

      {/* Stats */}
      <div className="home-stats container">
        {[
          { number: '8.34', label: 'CGPA', suffix: '' },
          { number: '200', label: 'LeetCode Problems', suffix: '+' },
          { number: '3', label: 'Projects Built', suffix: '' },
          { number: '2024', label: 'Batch', suffix: '' },
        ].map((stat) => (
          <div className="stat-item" key={stat.label}>
            <span className="stat-number">{stat.number}<span className="stat-suffix">{stat.suffix}</span></span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
