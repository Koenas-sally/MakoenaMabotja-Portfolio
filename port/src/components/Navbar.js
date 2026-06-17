import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import logo from "../Assets/msm-logo.png";
import { AiFillStar, AiOutlineHome, AiOutlineFundProjectionScreen, AiOutlineUser, } from "react-icons/ai";
import { CgFileDocument, CgGitFork } from "react-icons/cg";

const CYAN = "#008080";
const REPO_URL = "https://github.com/Koenas-sally/MakoenaMabotja-Portfolio"

function NavLink({ label, to, icon }) {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(to)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "'Outfit', sans-serif",
        fontSize: "0.85rem",
        fontWeight: 500,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        color: hovered ? "#f0ece3" : "#8892a0",
        background: "none",
        border: "none",
        cursor: "pointer",
        transition: "color 0.2s",
        position: "relative",
        padding: "4px 0",
      }}
    >
      <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        {icon} {label}
      </span>

      <motion.div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 1,
          background: CYAN,
          borderRadius: 1,
        }}
        animate={{ width: hovered ? "100%" : "0%" }}
        transition={{ duration: 0.22 }}
      />
    </button>
  );
}

function GitHubButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={REPO_URL}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        padding: "6px 12px",
        borderRadius: "8px",
        border: `1px solid ${hovered ? CYAN : "rgba(255,255,255,0.12)"}`,
        background: hovered ? "rgba(0,128,128,0.15)" : "rgba(255,255,255,0.03)",
        textDecoration: "none",
        transition: "all 0.2s",
      }}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
    >
      <CgGitFork style={{ color: CYAN, fontSize: "1.1rem" }} />
      <AiFillStar style={{ color: CYAN, fontSize: "1.1rem" }} />
    </motion.a>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "home", to: "/", icon: <AiOutlineHome /> },
    { label: "about", to: "/about", icon: <AiOutlineUser /> },
    { label: "projects", to: "/projects", icon: <AiOutlineFundProjectionScreen /> },
    { label: "cv", to: "/cv", icon: <CgFileDocument />},
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s",
        background: scrolled ? "rgba(8,12,16,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div
        style={{
          maxWidth: "72rem",
          margin: "0 auto",
          padding: "0 1.5rem",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <motion.img
          src={logo}
          alt="Logo"
          onClick={() => navigate("/")}
          style={{
            maxHeight: "52px",
            width: "auto",
            cursor: "pointer",
          }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.97 }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          {links.map(({ label, to, icon }) => (
            <NavLink key={label} label={label} to={to} icon={icon} />
          ))}
          <GitHubButton />
        </div>
      </div>
    </nav>
  );
}

export default Nav;