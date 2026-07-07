import React from "react";
import { motion, useSpring } from "framer-motion";
import { useMousePosition } from "../hooks/useMousePosition.js";

export function CursorEffects() {
  const { x, y } = useMousePosition();
  const smoothX = useSpring(x, { stiffness: 120, damping: 26 });
  const smoothY = useSpring(y, { stiffness: 120, damping: 26 });

  return (
    <>
      <motion.div className="mouse-glow" style={{ left: smoothX, top: smoothY }} />
      <motion.div className="cursor-ring" style={{ left: smoothX, top: smoothY }} />
    </>
  );
}
