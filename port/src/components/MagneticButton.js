import { motion } from "framer-motion";
import useMagneticButton from "../hooks/useMagneticButton";

const CYAN = "#00d4ff";

function MagneticButton({ children, href, primary = false, icon, onClick }) {
  const { ref, hovered, springX, springY, handlers } = useMagneticButton();

  return (
    <motion.a
      ref={ref}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      style={{
        x: springX,
        y: springY,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "14px 28px",
        borderRadius: 6,
        fontFamily: "'Outfit', sans-serif",
        fontWeight: 500,
        fontSize: "0.95rem",
        letterSpacing: "0.02em",
        textDecoration: "none",
        cursor: "pointer",
        transition: "background 0.2s, color 0.2s, box-shadow 0.2s",
        ...(primary
          ? {
              background: hovered ? "#33ddff" : CYAN,
              color: "#080c10",
              border: "1px solid transparent",
              boxShadow: hovered ? `0 8px 28px ${CYAN}45` : "none",
            }
          : {
              background: "transparent",
              color: hovered ? "#f0ece3" : "#8892a0",
              border: "1px solid rgba(255,255,255,0.12)",
            }),
      }}
      {...handlers}
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
    >
      {icon}
      {children}
    </motion.a>
  );
}

export default MagneticButton;