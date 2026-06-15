import React, { useState } from "react";
import { motion } from "framer-motion";
import { AiFillGithub } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

const CYAN = "#008080";

const SOCIALS = [
  { icon: <AiFillGithub />, url: "https://github.com/Koenas-sally" },
  { icon: <FaLinkedinIn />, url: "https://linkedin.com/in/makoenasally" },
];

function SocialIcon({ icon, url }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.95 }}
      style={{
        color: hovered ? "#fff" : "rgba(255,255,255,0.6)",
        fontSize: "1.4rem",
        transition: "color 0.2s",
        display: "flex",
        alignItems: "center",
      }}
    >
      {icon}
    </motion.a>
  );
}

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "rgba(8,12,16,0.95)",
        borderTop: `1px solid ${CYAN}22`,
        padding: "0.75rem 1.5rem",
      }}
    >
      <div
        style={{
          maxWidth: "72rem",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          alignItems: "center",
        }}
      >
        {/* Col 1 — Designed by */}
        <div>
          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "0.8rem",
            color: "rgba(255,255,255,0.4)",
            margin: 0,
            letterSpacing: "0.04em",
          }}>
            Designed by
          </p>
          <p style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "1rem",
            color: CYAN,
            margin: "4px 0 0",
            fontWeight: 600,
          }}>
            Makoena Sally Mabotja
          </p>
        </div>

        {/* Col 2 — Copyright */}
        <div style={{ textAlign: "center" }}>
          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "0.8rem",
            color: "rgba(255,255,255,0.35)",
            margin: 0,
            letterSpacing: "0.04em",
          }}>
            Copyright © {year} MSM.
          </p>
        </div>

        {/* Col 3 — Socials */}
        <div style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "1.2rem",
          alignItems: "center",
        }}>
          {SOCIALS.map(({ icon, url }) => (
            <SocialIcon key={url} icon={icon} url={url} />
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;