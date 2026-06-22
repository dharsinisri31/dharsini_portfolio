import React from 'react';
import {
  SiPython,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiTensorflow,
  SiPytorch,
  SiKeras,
  SiGit,
  SiHtml5,
  SiCss,
  SiVercel,
  SiRender,
  SiVscodium,
} from 'react-icons/si';
import { FaJava, FaDatabase, FaCode } from 'react-icons/fa';
import './Skills.css';

const skillCategories = [
  {
    title: 'Languages',
    color: '#38bdf8',
    skills: [
      { name: 'Python', icon: <SiPython /> },
      { name: 'Java', icon: <FaJava /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
      { name: 'C', icon: <FaCode /> },
    ],
  },
  {
    title: 'Frontend',
    color: '#7dd3fc',
    skills: [
      { name: 'React.js', icon: <SiReact /> },
      { name: 'HTML5', icon: <SiHtml5 /> },
      { name: 'CSS3', icon: <SiCss /> },
    ],
  },
  {
    title: 'Backend',
    color: '#0ea5e9',
    skills: [
      { name: 'Node.js', icon: <SiNodedotjs /> },
      { name: 'Express.js', icon: <SiExpress /> },
    ],
  },
  {
    title: 'Database',
    color: '#38bdf8',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb /> },
      { name: 'MySQL', icon: <SiMysql /> },
    ],
  },
  {
    title: 'AI / Deep Learning',
    color: '#7dd3fc',
    skills: [
      { name: 'TensorFlow', icon: <SiTensorflow /> },
      { name: 'PyTorch', icon: <SiPytorch /> },
      { name: 'Keras', icon: <SiKeras /> },
    ],
  },
  {
    title: 'Tools & Deployment',
    color: '#0ea5e9',
    skills: [
      { name: 'Git', icon: <SiGit /> },
      { name: 'Vercel', icon: <SiVercel /> },
      { name: 'Render', icon: <SiRender /> },
      { name: 'VS Code', icon: <SiVscodium /> },
    ],
  },
];

function SkillCard({ name, icon }) {
  return (
    <div className="skill-item">
      <div className="skill-icon">{icon}</div>
      <p className="skill-name">{name}</p>
    </div>
  );
}

export default function Skills() {
  return (
    <div className="container">
      <p className="section-subtitle">What I Know</p>
      <h2 className="section-title">
        Technical <span>Skills</span>
      </h2>
      <div className="section-divider" />

      <div className="skills-grid">
        {skillCategories.map((cat) => (
          <div className="skill-category card" key={cat.title}>
            <div className="category-header">
              <FaDatabase color={cat.color} />
              <h3
                className="category-title"
                style={{ color: cat.color }}
              >
                {cat.title}
              </h3>
            </div>

            <div className="skills-list">
              {cat.skills.map((skill) => (
                <SkillCard
                  key={skill.name}
                  name={skill.name}
                  icon={skill.icon}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="coursework-section">
        <h3 className="coursework-title">
          Relevant Coursework
        </h3>

        <div className="coursework-tags">
          {[
            'Data Structures',
            'Operating Systems',
            'DBMS',
            'Machine Learning',
            'Deep Learning',
            'Algorithms',
            'OOP',
            'Computer Networks',
          ].map((course) => (
            <span className="tag" key={course}>
              {course}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}