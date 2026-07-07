import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import { CursorEffects } from "./components/CursorEffects.jsx";
import { Navbar } from "./components/Navbar.jsx";
import { ScrollProgress } from "./components/ScrollProgress.jsx";
import { Contact } from "./sections/Contact.jsx";
import { Hero } from "./sections/Hero.jsx";
import { Projects } from "./sections/Projects.jsx";
import { Skills } from "./sections/Skills.jsx";

function App() {
  return (
    <>
      <ScrollProgress />
      <CursorEffects />
      <Navbar />
      <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </motion.main>
      <footer>
        <span>Mohamed Amhzoune</span>
        <span>Built with React, Framer Motion, and careful frontend craft.</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
