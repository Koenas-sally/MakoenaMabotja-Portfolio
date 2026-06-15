import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaEnvelope, FaLinkedinIn } from "react-icons/fa";
import FadeUp from "../hooks/useFadeUp";
import StarField from "./Particles";

const BG = "#080c10";
const CYAN = "#008080";
const GREEN = "#1db86a";

function Contact() {
  const links = [
    {
      label: "Email",
      href: "mailto:sallykoenas@gmail.com",
      icon: <FaEnvelope size={20} />,
      color: CYAN
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/makoenasally",
      icon: <FaLinkedinIn size={20} />,
      color: "#38bdf8"
    },
    {
      label: "GitHub",
      href: "https://github.com/Koenas-sally",
      icon: <FaGithub size={20} />,
      color: GREEN
    }
  ];

  return (
    <section id="contact" style={{ background: BG, padding: "40px 0 40px", position: "relative" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>

        <StarField id="contact-stars" />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            justifyContent: "center"
          }}
        >
          <FadeUp>
            <h2
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 400,
                fontSize: "clamp(2rem, 5vw, 3rem)",
                color: "#f0ece3",
                letterSpacing: "0.05em",
                marginBottom: "1rem"
              }}
            >
              Find Me On
            </h2>
            <p
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "0.9rem",
                color: "#8892a0",
                marginBottom: "2rem",
                letterSpacing: "0.02em"
              }}
            >
              Feel free to <span style={{ color: CYAN }}>connect</span> with me
            </p>
          </FadeUp>

          <FadeUp delay={0.15}>
            <div
              style={{
                display: "flex",
                gap: 20,
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              {links.map((link, i) => (
                <SocialIcon key={link.label} {...link} index={i} />
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function SocialIcon({ href, icon, color }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 1.1, y: -4 }}
      transition={{ duration: 0.2 }}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 52,
        height: 52,
        borderRadius: "50%",
        background: hovered ? "#f0ece3" : "rgba(255,255,255,0.08)",
        border: "1px solid rgba(255,255,255,0.1)",
        color: hovered ? color : "#f0ece3",
        textDecoration: "none",
        transition: "background 0.25s, color 0.25s, border-color 0.25s",
        cursor: "pointer",
        backdropFilter: hovered ? "none" : "blur(4px)"
      }}
    >
      {icon}
    </motion.a>
  );
}

export default Contact;