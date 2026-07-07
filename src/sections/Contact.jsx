import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { MagneticButton } from "../components/MagneticButton.jsx";
import { SectionHeader } from "../components/SectionHeader.jsx";
import { contactMethods } from "../constants/profile.js";
import { scaleIn, slideUp, stagger, viewport } from "../utils/animations.js";

export function Contact() {
  const [sent, setSent] = useState(false);

  const submit = (event) => {
    event.preventDefault();
    setSent(true);
    window.setTimeout(() => setSent(false), 3600);
  };

  return (
    <section id="contact" className="section-pad contact-section">
      <SectionHeader
        eyebrow="Contact"
        title="A simple path from interest to interview."
        description="Reach out for internships, junior frontend opportunities, freelance UI work, or collaboration."
      />
      <div className="contact-layout">
        <motion.div className="contact-methods" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>
          {contactMethods.map(({ label, value, href, icon: Icon }) => (
            <motion.a className="contact-method glass-card" href={href} variants={slideUp} key={label}>
              <span className="icon-shell"><Icon size={20} /></span>
              <span>
                <small>{label}</small>
                <strong>{value}</strong>
              </span>
            </motion.a>
          ))}
        </motion.div>
        <motion.form className="contact-form glass-card" onSubmit={submit} variants={scaleIn} initial="hidden" whileInView="visible" viewport={viewport}>
          <label>
            Name
            <input required type="text" name="name" placeholder="Your name" />
          </label>
          <label>
            Email
            <input required type="email" name="email" placeholder="you@example.com" />
          </label>
          <label>
            Message
            <textarea required name="message" rows="5" placeholder="Tell me about the role or project." />
          </label>
          <MagneticButton className="form-submit"><Send size={17} /> Send Message</MagneticButton>
          <AnimatePresence>
            {sent && (
              <motion.div className="success-message" initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.96 }}>
                <CheckCircle2 size={20} /> Message ready. Thanks for reaching out.
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>
      </div>
    </section>
  );
}
