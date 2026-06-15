import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CYAN = "#00d4ff";

export function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const springX = useSpring(x, { stiffness: 80, damping: 18 });
  const springY = useSpring(y, { stiffness: 80, damping: 18 });

  useEffect(() => {
    const move = (e) => { 
        x.set(e.clientX); 
        y.set(e.clientY); 
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        width: 340,
        height: 340,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${CYAN}12 0%, transparent 65%)`,
        pointerEvents: "none",
        zIndex: 2,
        mixBlendMode: "screen",
      }}
    />
  );
}

export default CursorGlow;