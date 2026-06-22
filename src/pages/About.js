import React from 'react';
import { FiUser, FiMail, FiPhone, FiMapPin, FiCode } from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';
import './About.css';

export default function About() {
  return (
    <div className="container">
      <p className="section-subtitle">Get To Know Me</p>
      <h2 className="section-title">About <span>Me</span></h2>
      <div className="section-divider" />

      <div className="about-grid">
        <div className="about-left">
          <div className="about-avatar">
            <div className="avatar-ring">
              <div className="avatar-inner">
                <FiUser size={60} color="var(--accent-blue)" />
              </div>
            </div>
            <div className="avatar-badge">
              <FaGraduationCap size={14} />
              <span>B.Tech AI & DS</span>
            </div>
          </div>

          <div className="info-list">
            {[
              { icon: <FiUser />, label: 'Name', value: 'Dharsini Sri V S' },
              { icon: <FiMail />, label: 'Email', value: 'dharsinisri2007@gmail.com' },
              { icon: <FiPhone />, label: 'Phone', value: '+91 9360696435' },
              { icon: <FiMapPin />, label: 'Location', value: 'Tamil Nadu, India' },
            ].map(info => (
              <div className="info-item" key={info.label}>
                <span className="info-icon">{info.icon}</span>
                <div>
                  <span className="info-label">{info.label}</span>
                  <span className="info-value">{info.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-right">
          <h3 className="about-heading">Passionate about AI & Full-Stack Development</h3>
          <p className="about-text">
            I'm a first-year B.Tech student in Artificial Intelligence and Data Science at 
            Kongu Engineering College, with a strong passion for building intelligent systems 
            and modern web applications. My journey blends the analytical rigor of AI with 
            the creativity of full-stack development.
          </p>
          <p className="about-text">
            I specialize in the MERN stack — MongoDB, Express.js, React.js, and Node.js — 
            and have hands-on experience developing full-stack web applications. On the AI 
            side, I work with TensorFlow, PyTorch, and Keras for Machine Learning and 
            Deep Learning projects.
          </p>
          <p className="about-text">
            With 200+ LeetCode problems solved in Java, I constantly sharpen my 
            problem-solving skills. I believe that great software is built at the 
            intersection of technical expertise, creativity, and a user-first mindset.
          </p>

          <div className="about-highlights">
            {[
              { icon: <FiCode />, title: 'Full-Stack Dev', desc: 'MERN Stack expertise' },
              { icon: '🧠', title: 'AI & ML', desc: 'Deep Learning & Analytics' },
              { icon: '⚡', title: 'Problem Solver', desc: '200+ LeetCode solved' },
            ].map(h => (
              <div className="highlight-card" key={h.title}>
                <span className="highlight-icon">{h.icon}</span>
                <div>
                  <div className="highlight-title">{h.title}</div>
                  <div className="highlight-desc">{h.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
