import { useRef, useState } from "react";
import { useMotionValue, useSpring } from "framer-motion";

function useMagneticButton() {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 200, damping: 18 });
  const springY = useSpring(y, { stiffness: 200, damping: 18 });

  const [hovered, setHovered] = useState(false);

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.28);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.28);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return {
    ref,
    hovered,
    springX,
    springY,
    handlers: {
      onMouseMove: handleMove,
      onMouseEnter: () => setHovered(true),
      onMouseLeave: handleLeave,
    },
  };
}

export default useMagneticButton;
