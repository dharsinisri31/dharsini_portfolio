import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Education from './pages/Education';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import './App.css';

function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY });
    const enter = () => setHovered(true);
    const leave = () => setHovered(false);

    window.addEventListener('mousemove', move);

    const addListeners = () => {
      document.querySelectorAll('a, button, .card, input, textarea, [data-hover]').forEach(el => {
        el.addEventListener('mouseenter', enter);
        el.addEventListener('mouseleave', leave);
      });
    };

    addListeners();
    const observer = new MutationObserver(addListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', move);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className={`cursor-outer ${hovered ? 'hovered' : ''}`} style={{ left: pos.x, top: pos.y }} />
      <div className="cursor-inner" style={{ left: pos.x, top: pos.y }} />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <CustomCursor />
        <div className="bg-grid" />
        <Navbar />
        <main>
          <section id="home"><Home /></section>
          <section id="about"><About /></section>
          <section id="skills"><Skills /></section>
          <section id="projects"><Projects /></section>
          <section id="education"><Education /></section>
          <section id="contact"><Contact /></section>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
