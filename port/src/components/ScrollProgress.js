import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const CYAN = "#00d4ff";
const GREEN = "#1db86a";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handler = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      setProgress(total > 0 ? el.scrollTop / total : 0);
    };

    window.addEventListener("scroll", handler);
    handler();
    
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        zIndex: 100,
        background: "rgba(255,255,255,0.06)",
      }}
    >
      <motion.div
        style={{
          height: "100%",
          background: `linear-gradient(90deg, ${CYAN}, ${GREEN})`,
          transformOrigin: "left",
        }}
        animate={{ scaleX: progress }}
        transition={{ duration: 0 }}
      />
    </div>
  );
}

export default ScrollProgress;