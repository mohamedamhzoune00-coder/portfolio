import React from "react";
import { motion } from "framer-motion";
import { slideUp } from "../utils/animations.js";

export function SkillCard({ skill }) {
  const Icon = skill.icon;
  return (
    <motion.article className="skill-card glass-card" variants={slideUp}>
      <div className="skill-top">
        <span className="icon-shell"><Icon size={22} /></span>
        <div>
          <h3>{skill.name}</h3>
          <p>{skill.category}</p>
        </div>
      </div>
      <div className="skill-meta">
        <span>Experience level</span>
        <strong>{skill.level}%</strong>
      </div>
      <div className="skill-track" aria-label={`${skill.name} experience ${skill.level}%`}>
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: skill.level / 100 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.article>
  );
}
