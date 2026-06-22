import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin } from 'react-icons/fi';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailto = `mailto:dharsinisri2007@gmail.com?subject=${encodeURIComponent(form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
    window.location.href = mailto;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <div className="container">
      <p className="section-subtitle">Let's Connect</p>
      <h2 className="section-title">Get In <span>Touch</span></h2>
      <div className="section-divider" />

      <div className="contact-grid">
        <div className="contact-info">
          <p className="contact-intro">
            I'm always open to new opportunities, collaborations, and interesting conversations. 
            Whether you have a project in mind or just want to say hi — drop me a message!
          </p>

          <div className="contact-items">
            {[
              { icon: <FiMail />, label: 'Email', value: 'dharsinisri2007@gmail.com', href: 'mailto:dharsinisri2007@gmail.com' },
              { icon: <FiPhone />, label: 'Phone', value: '+91 9360696435', href: 'tel:+919360696435' },
              { icon: <FiMapPin />, label: 'Location', value: 'Tamil Nadu, India', href: null },
            ].map(item => (
              <div className="contact-item" key={item.label}>
                <div className="contact-icon-wrap">
                  {item.icon}
                </div>
                <div>
                  <div className="contact-item-label">{item.label}</div>
                  {item.href
                    ? <a href={item.href} className="contact-item-value link">{item.value}</a>
                    : <div className="contact-item-value">{item.value}</div>
                  }
                </div>
              </div>
            ))}
          </div>

          <div className="contact-socials">
            <a href="https://linkedin.com/in/dharsinisri" target="_blank" rel="noopener noreferrer" className="social-btn">
              <FiLinkedin size={20} />
              <span>LinkedIn</span>
            </a>
            <a href="https://github.com/dharsinisri" target="_blank" rel="noopener noreferrer" className="social-btn">
              <FiGithub size={20} />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <form className="contact-form card" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Your Email</label>
              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="Project Collaboration"
              value={form.subject}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Tell me about your project or opportunity..."
              rows={6}
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" className={`btn-primary send-btn ${sent ? 'sent' : ''}`}>
            <FiSend size={18} />
            {sent ? 'Message Sent! ✓' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
}
