import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { AnimatedCounter } from "../components/AnimatedCounter.jsx";
import { MagneticButton } from "../components/MagneticButton.jsx";
import { profile, socials, stats } from "../constants/profile.js";
import { slideUp, stagger } from "../utils/animations.js";

export function Hero() {
  return (
    <section id="home" className="hero section-pad">
      <div className="animated-gradient" />
      <div className="floating-icons" aria-hidden="true">
        {[Sparkles, Github, Linkedin, Mail].map((Icon, index) => (
          <motion.span key={index} animate={{ y: [0, -16, 0], rotate: [0, 7, 0] }} transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}>
            <Icon size={20} />
          </motion.span>
        ))}
      </div>
      <div className="hero-inner">
        <motion.div className="hero-copy" variants={stagger} initial="hidden" animate="visible">
          <motion.span className="hero-pill" variants={slideUp}>Available for junior frontend roles</motion.span>
          <motion.p className="greeting" variants={slideUp}>{profile.greeting}</motion.p>
          <motion.h1 variants={slideUp}>{profile.name}</motion.h1>
          <motion.div className="role-line" variants={slideUp}>
            <span>Building as a</span>
            <motion.strong key={profile.roles[0]} animate={{ opacity: [0, 1, 1, 0], y: [14, 0, 0, -12], filter: ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"] }} transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}>
              {profile.roles[0]}
            </motion.strong>
          </motion.div>
          <motion.p className="hero-description" variants={slideUp}>{profile.summary}</motion.p>
          <motion.div className="hero-actions" variants={slideUp}>
            <MagneticButton href="#projects">View Projects <ArrowRight size={17} /></MagneticButton>
            <MagneticButton href={`mailto:${profile.email}`} variant="secondary">Contact Me <Mail size={17} /></MagneticButton>
          </motion.div>
          <motion.div className="social-row" variants={slideUp}>
            {socials.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                <Icon size={18} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92, filter: "blur(16px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}>
          <div className="avatar-orbit">
            <span className="orbit one" />
            <span className="orbit two" />
            <div className="avatar-card">
              <div className="avatar-photo-shell">
                <img src="assets/profile-photo.png" alt="Portrait of Mohamed Amhzoune" onError={(event) => {
                  event.currentTarget.hidden = true;
                  event.currentTarget.nextElementSibling.hidden = false;
                }} />
                <span className="avatar-mark" hidden>MA</span>
              </div>
              <p>Frontend Developer</p>
              <small>React • Motion • UI Systems</small>
            </div>
          </div>
        </motion.div>
      </div>
      <motion.div className="stats-grid" variants={stagger} initial="hidden" animate="visible">
        {stats.map(({ label, value, suffix, icon: Icon }) => (
          <motion.article className="stat-card glass-card" variants={slideUp} key={label}>
            <Icon size={20} />
            <strong><AnimatedCounter value={value} suffix={suffix} /></strong>
            <span>{label}</span>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
