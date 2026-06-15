import './App.css';
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Hero from './components/Home/Hero';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import CursorGlow from './components/CursorGlow';
import Skills from './components/About/Skills';
import Preloader from './components/Pre';
import Footer from './components/Footer';
import Resume from './components/Resume/Resume';
import Projects from './components/Projects/Projects';

function App() {
  const [load, upadateLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      upadateLoad(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <Preloader load={load} />
      <div style={{ fontFamily: "'Outfit', sans-serif", background: "#080c10", minHeight: "100vh", overflowX: "hidden" }}>
        <CursorGlow />
        <ScrollProgress />
        <Navbar />
        <Routes>
          <Route path="/" element={<Hero />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<Skills />} />
          <Route path="/cv" element={<Resume />} />
        </Routes>
      </div>
      <Footer />
    </Router>
    
      
  );
}

export default App;
