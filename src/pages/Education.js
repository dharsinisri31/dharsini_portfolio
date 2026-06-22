import React from 'react';
import { FaGraduationCap, FaSchool, FaStar } from 'react-icons/fa';
import { FiCalendar, FiAward } from 'react-icons/fi';
import './Education.css';

const education = [
  {
    degree: 'Bachelor of Technology',
    field: 'Artificial Intelligence & Data Science',
    institution: 'Kongu Engineering College',
    period: 'Aug 2024 – May 2028',
    score: 'CGPA: 8.34',
    icon: <FaGraduationCap />,
    status: 'Ongoing',
    color: '#38bdf8',
    desc: 'Pursuing B.Tech with a focus on AI, Data Science, and Full-Stack Development. Active in building real-world projects and solving competitive programming challenges.',
  },
  {
    degree: 'Higher Secondary Certificate',
    field: 'Class XII – Science Stream',
    institution: 'Shree Vidhyalaya Matric. Hr. Sec. School',
    period: 'Jun 2023 – Apr 2024',
    score: 'Percentage: 87.83%',
    icon: <FaSchool />,
    status: 'Completed',
    color: '#7dd3fc',
    desc: 'Completed Higher Secondary education with a strong focus on Mathematics and Science, building the foundation for engineering studies.',
  },
  {
    degree: 'Secondary School Leaving Certificate',
    field: 'Class X',
    institution: 'Shree Vidhyalaya Matric. Hr. Sec. School',
    period: 'Jun 2021 – Apr 2022',
    score: 'Percentage: 93.4%',
    icon: <FaSchool />,
    status: 'Completed',
    color: '#0ea5e9',
    desc: 'Secured excellent marks in SSLC with consistent academic performance across all subjects.',
  },
];

export default function Education() {
  return (
    <div className="container">
      <p className="section-subtitle">Academic Background</p>
      <h2 className="section-title">My <span>Education</span></h2>
      <div className="section-divider" />

      <div className="edu-timeline">
        {education.map((edu, i) => (
          <div className="edu-item" key={edu.degree}>
            <div className="edu-connector">
              <div className="edu-dot" style={{ background: edu.color, boxShadow: `0 0 15px ${edu.color}60` }}>
                <span style={{ color: edu.color === '#7dd3fc' || edu.color === '#38bdf8' ? '#0a0a0f' : '#fff' }}>
                  {edu.icon}
                </span>
              </div>
              {i < education.length - 1 && <div className="edu-line" />}
            </div>

            <div className="edu-card card">
              <div className="edu-card-top">
                <div>
                  <span className={`edu-status ${edu.status === 'Ongoing' ? 'ongoing' : 'done'}`}>
                    {edu.status === 'Ongoing' ? '● ' : '✓ '}
                    {edu.status}
                  </span>
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <p className="edu-field" style={{ color: edu.color }}>{edu.field}</p>
                </div>
                <div className="edu-score-badge" style={{ borderColor: edu.color + '40', color: edu.color }}>
                  <FiAward size={14} />
                  <span>{edu.score}</span>
                </div>
              </div>

              <div className="edu-meta">
                <span className="edu-institution">
                  <FaSchool size={13} />
                  {edu.institution}
                </span>
                <span className="edu-period">
                  <FiCalendar size={13} />
                  {edu.period}
                </span>
              </div>

              <p className="edu-desc">{edu.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
