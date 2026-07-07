import React from "react";
import { Github, MonitorUp } from "lucide-react";
import { motion } from "framer-motion";
import { MagneticButton } from "../components/MagneticButton.jsx";
import { ProjectVisual } from "../components/ProjectVisual.jsx";
import { SectionHeader } from "../components/SectionHeader.jsx";
import { TiltCard } from "../components/TiltCard.jsx";
import { projects } from "../constants/profile.js";
import { slideUp, stagger, viewport } from "../utils/animations.js";

export function Projects() {
  return (
    <section id="projects" className="section-pad">
      <SectionHeader
        eyebrow="Selected work"
        title="Projects designed to show product thinking."
        description="Cards include visual context, status, stack, features, source actions, hover motion, tilt interaction, and gradient borders."
      />
      <motion.div className="projects-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
        {projects.map((project) => (
          <motion.div variants={slideUp} key={project.title}>
            <TiltCard className="project-card">
              <div className="project-badge">{project.status}</div>
              <ProjectVisual type={project.visual} />
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="stack-row">
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
                <ul className="feature-list">
                  {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <div className="project-actions">
                  <MagneticButton href={project.github} variant="secondary"><Github size={16} /> GitHub</MagneticButton>
                  <MagneticButton href={project.live}><MonitorUp size={16} /> Live Demo</MagneticButton>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
