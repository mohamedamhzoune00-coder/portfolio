import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { navItems, profile } from "../constants/profile.js";
import { useActiveSection } from "../hooks/useActiveSection.js";
import { MagneticButton } from "./MagneticButton.jsx";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navItems.map((item) => item.id));

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const label = navItems.find((item) => item.id === active)?.label;
    document.title = active === "home" ? "Mohamed Amhzoune | Frontend Developer Portfolio" : `${label} | Mohamed Amhzoune`;
  }, [active]);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <motion.header className={`navbar ${scrolled ? "is-scrolled" : ""}`} initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}>
      <a className="brand" href="#home" aria-label="Mohamed Amhzoune home">
        <span>MA</span>
        <strong>Mohamed</strong>
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <button key={item.id} className={active === item.id ? "active" : ""} onClick={() => goTo(item.id)}>
            {item.label}
          </button>
        ))}
      </nav>
      <div className="nav-actions">
        <MagneticButton href={profile.cvUrl} download variant="secondary" className="cv-button">
          <Download size={16} /> CV
        </MagneticButton>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-nav" initial={{ opacity: 0, y: -12, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -12, filter: "blur(8px)" }}>
            {navItems.map((item) => (
              <button key={item.id} className={active === item.id ? "active" : ""} onClick={() => goTo(item.id)}>
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
