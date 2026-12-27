import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaFileAlt } from "react-icons/fa";
import MagneticButton from "../MagneticButton";
import avatar from "../../Assets/home-main.png"; 
import StarField from "../Particles";
import Home from "./Home";
import Contact from "../Contact";
import { useNavigate } from "react-router-dom";

const CYAN = "#008080";

const ROLES = [ "Software Engineer", "Computer Science and Mathematics Graduate", "Full-Stack Developer", ];

function TypeWriter({ words }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  // Cursor blink
  useEffect(() => {
    const blinkInterval = setInterval(() => setBlink((b) => !b), 500);
    return () => clearInterval(blinkInterval);
  }, []);

  // Typewriter logic
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !deleting) {
      setTimeout(() => setDeleting(true), 1500); // pause before deleting
      return;
    }
    if (subIndex === 0 && deleting) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((s) => s + (deleting ? -1 : 1));
    }, deleting ? 60 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, index, deleting, words]);

  return (
    <span style={{ color: CYAN, fontFamily: "'JetBrains Mono', monospace" }}>
      {words[index].substring(0, subIndex)}
      <span style={{ opacity: blink ? 1 : 0, color: CYAN }}>|</span>
    </span>
  );
}

export function Hero() {
  const navigate = useNavigate();

  // Open the CV page without reloading the site (Ctrl/Cmd-click still opens a new tab)
  const openCV = (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    navigate("/cv");
    window.scrollTo(0, 0);
  };

  return (
    <section
    
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#080c10",
        paddingTop: "3.5rem", 
        paddingBottom: "2rem",
        overflow: "hidden",
      }}
    >
      <StarField id="hero-stars" />

      {/* Main content row */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1152,
          margin: "0 auto",
          padding: "2rem 1.5rem",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "4rem",
        }}
      >
        {/* Left — text */}
        <div style={{ flex: 1 }}>
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              marginBottom: "0.2em",
              background: `${CYAN}12`,
              border: `1px solid ${CYAN}30`,
              borderRadius: 100,
              padding: "6px 14px",
            }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                color: CYAN,
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: "0.05em",
              }}
            >
              📍 Johannesburg, ZA
            </span>
          </motion.div>

          {/* Hi there line */}
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "clamp(1rem, 2vw, 1.3rem)",
              color: "#f0ece3",
              marginBottom: "0.2em",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            Hi There!{" "}
            <motion.span
              animate={{ rotate: [0, 20, -10, 20, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
              style={{ display: "inline-block", transformOrigin: "70% 70%" }}
            >
              👋
            </motion.span>
          </motion.p>

          {/* Name lines */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 900,
              lineHeight: 0.65,
              letterSpacing: "-0.04em",
              color: "#f0ece3",
              marginBottom: "0em",
              fontSize: "clamp(3.5rem,10vw,9rem)",
            }}
          >
            Makoena
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 900,
              lineHeight: 0.65,
              letterSpacing: "-0.04em",
              color: CYAN,
              marginBottom: "0.3em",
              fontSize: "clamp(3.5rem,10vw,9rem)",
            }}
          >
            Mabotja
          </motion.h1>

          {/* Typewriter roles */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 300,
              fontSize: "clamp(1.1rem,2.5vw,1.5rem)",
              color: "#8892a0",
              marginBottom: "2.5rem",
              letterSpacing: "0.01em",
              minHeight: "2em",
            }}
          >
            <TypeWriter words={ROLES} />
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            style={{ display: "flex", flexWrap: "wrap", gap: 16 }}
          >
            <MagneticButton
              href="mailto:sallykoenas@gmail.com"
              primary
              icon={<FaEnvelope size={16} />}
            >
              Get in touch
            </MagneticButton>
            <MagneticButton
              href="/cv" 
              onClick={openCV} 
              icon={<FaFileAlt size={16} />}
            >
              View CV
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right — avatar */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ flexShrink: 0 }}
        >
          {/* Subtle glow behind image */}
          <div style={{ position: "relative", display: "inline-block" }}>
            <div
              style={{
                position: "absolute",
                inset: "-20px",
                borderRadius: "50%",
                background: `radial-gradient(circle, ${CYAN}18 0%, transparent 70%)`,
                pointerEvents: "none",
              }}
            />
            <img
              src={avatar}
              alt="Avatar"
              style={{
                width: "clamp(400px, 45vw, 650px)", 
                height: "auto",
                position: "relative",
                display: "block",
                filter: "drop-shadow(0 0 40px rgba(0,212,255,0.15))",
              }}
            />
          </div>
        </motion.div>
      </div>

       {/* Home section with reduced top padding */}
      <div style={{ paddingTop: 0 }}>
        <Home />
      </div>

      {/* Contact section with reduced top padding */}
      <div style={{ paddingTop: 0 }}>
        <Contact />
      </div>

    </section>
  );
}

export default Hero;