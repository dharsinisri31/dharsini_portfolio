import React from 'react';
import { FiGithub, FiExternalLink, FiCalendar } from 'react-icons/fi';
import { SiPython, SiReact, SiMongodb, SiNodedotjs, SiExpress } from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import './Projects.css';

const projects = [
  {
    title: 'Online Shopping Analysis',
    subtitle: 'Machine Learning Project',
    period: 'Jan 2026 – May 2026',
    description:
      'Developed a machine learning-based online shopping analysis system to analyze customer purchasing behavior and predict product preferences. Implemented data preprocessing, visualization, and classification algorithms to improve recommendation accuracy.',
    tech: [
      { name: 'Python', icon: <SiPython /> },
      { name: 'ML Algorithms', icon: '🤖' },
      { name: 'Data Viz', icon: '📊' },
    ],
    color: '#38bdf8',
    emoji: '🛒',
  },
  {
    title: 'Farm Management Platform',
    subtitle: 'MERN Stack Application',
    period: 'Feb 2026 – Apr 2026',
    description:
      'Developed a MERN stack-based farm management platform to help farmers manage crops, inventory, sales, and daily farming activities efficiently. Implemented user authentication, real-time data management, and responsive dashboards.',
    tech: [
      { name: 'React.js', icon: <SiReact /> },
      { name: 'MongoDB', icon: <SiMongodb /> },
      { name: 'Node.js', icon: <SiNodedotjs /> },
      { name: 'Express.js', icon: <SiExpress /> },
    ],
    color: '#7dd3fc',
    emoji: '🌾',
  },
  {
    title: 'Custom Text Editor',
    subtitle: 'Console-Based Application',
    period: 'Aug 2025 – Nov 2025',
    description:
      'Developed a console-based custom text editor with features such as file creation, editing, saving, searching, and deleting text. Implemented efficient string handling and file management operations for a lightweight user experience.',
    tech: [
      { name: 'Java', icon: <FaJava /> },
      { name: 'File I/O', icon: '📁' },
      { name: 'String Handling', icon: '⚡' },
    ],
    color: '#0ea5e9',
    emoji: '📝',
  },
];

export default function Projects() {
  return (
    <div className="container">
      <p className="section-subtitle">What I've Built</p>
      <h2 className="section-title">My <span>Projects</span></h2>
      <div className="section-divider" />

      <div className="projects-grid">
        {projects.map((proj, i) => (
          <div className="project-card card" key={proj.title} style={{ '--proj-color': proj.color }}>
            <div className="project-top">
              <div className="project-emoji">{proj.emoji}</div>
              <div className="project-links">
                <a href="https://github.com/dharsinisri" target="_blank" rel="noopener noreferrer" className="proj-link" aria-label="GitHub">
                  <FiGithub size={18} />
                </a>
              </div>
            </div>

            <div className="project-period">
              <FiCalendar size={12} />
              <span>{proj.period}</span>
            </div>

            <h3 className="project-title">{proj.title}</h3>
            <p className="project-subtitle">{proj.subtitle}</p>
            <p className="project-desc">{proj.description}</p>

            <div className="project-tech">
              {proj.tech.map(t => (
                <span className="tech-tag" key={t.name}>
                  <span className="tech-icon">{t.icon}</span>
                  {t.name}
                </span>
              ))}
            </div>

            <div className="project-accent" style={{ background: proj.color }} />
          </div>
        ))}
      </div>

      <div className="certifications-section">
        <h3 className="cert-heading">Certifications</h3>
        <div className="cert-grid">
          {[
            { org: 'NASSCOM', title: 'Data Processing & Visualization', icon: '📊' },
            { org: 'Infosys', title: 'JavaScript Certification', icon: '⚡' },
          ].map(cert => (
            <div className="cert-card card" key={cert.title}>
              <span className="cert-icon">{cert.icon}</span>
              <div>
                <div className="cert-org">{cert.org}</div>
                <div className="cert-title">{cert.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
