import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "../components/SectionHeader.jsx";
import { SkillCard } from "../components/SkillCard.jsx";
import { skills } from "../constants/profile.js";
import { stagger, viewport } from "../utils/animations.js";

export function Skills() {
  return (
    <section id="skills" className="section-pad">
      <SectionHeader
        eyebrow="Technical toolkit"
        title="Skill cards built for quick recruiter scanning."
        description="Each skill is shown with category context and an animated level indicator, so the page communicates practical ability without falling into a plain checklist."
      />
      <motion.div className="skills-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
        {skills.map((skill) => <SkillCard skill={skill} key={skill.name} />)}
      </motion.div>
    </section>
  );
}
