import React from "react";
import { motion } from "framer-motion";
import { slideUp, viewport } from "../utils/animations.js";

export function SectionHeader({ eyebrow, title, description }) {
  return (
    <motion.div className="section-header" variants={slideUp} initial="hidden" whileInView="visible" viewport={viewport}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}
