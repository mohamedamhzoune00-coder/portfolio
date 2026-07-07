import React, { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";

export function AnimatedCounter({ value, suffix = "" }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: 1.7,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest))
    });
    return () => controls.stop();
  }, [value]);

  return <motion.span>{display}{suffix}</motion.span>;
}
