import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, animate, motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import {
  ArrowRight, Atom, BriefcaseBusiness, CheckCircle2, Code2, Database, Download, Figma, Github, Globe2,
  Layers3, Linkedin, Mail, MapPin, Menu, MonitorUp, Phone, Rocket, Send, ShieldCheck, Sparkles, Terminal, X, Zap
} from "lucide-react";

const profile = {
  name: "Mohamed Amhzoune",
  greeting: "Hi, I am Mohamed",
  roles: ["Frontend Developer", "React UI Engineer", "Motion-focused Builder"],
  location: "Morocco",
  email: "mohamedamhzoune7@gmail.com",
  phone: "0702118449",
  linkedin: "https://linkedin.com/in/mohamed-amhzoune-dev",
  github: "https://github.com/mohamedamhzoune00-coder/AutoElite",
  portfolio: "https://mohamed-amhzoune.dev/",
  summary: "Junior frontend developer crafting fast, accessible, recruiter-ready web experiences with React, clean component systems, and polished interaction design.",
  cvUrl: "assets/Mohamed-Amhzoune-CV.pdf"
};

const navItems = ["home", "skills", "projects", "contact"].map((id) => ({ id, label: id[0].toUpperCase() + id.slice(1) }));
const socials = [{ label: "LinkedIn", href: profile.linkedin, icon: Linkedin }, { label: "GitHub", href: profile.github, icon: Github }, { label: "Email", href: `mailto:${profile.email}`, icon: Mail }];
const stats = [{ label: "Projects", value: 12, suffix: "+", icon: BriefcaseBusiness }, { label: "Technologies", value: 18, suffix: "+", icon: Layers3 }, { label: "Learning Journey", value: 2, suffix: " yrs", icon: Rocket }];
const skills = [
  ["React", "Frontend", 84, Atom], ["JavaScript", "Language", 86, Code2], ["TypeScript", "Language", 72, Terminal],
  ["HTML5", "Markup", 92, Globe2], ["CSS / Tailwind", "Styling", 88, Sparkles], ["Framer Motion", "Animation", 76, Zap],
  ["UI / UX Systems", "Design", 74, Figma], ["REST APIs", "Integration", 78, Database], ["Accessibility", "Quality", 80, ShieldCheck]
].map(([name, category, level, icon]) => ({ name, category, level, icon }));
const projects = [
  {
    title: "SaaS Analytics Dashboard", status: "Featured", visual: "dashboard",
    description: "A polished operations dashboard with KPI cards, responsive data layouts, command-style navigation, and smooth state transitions.",
    stack: ["React", "TypeScript", "Charts", "Framer Motion"], features: ["Responsive metrics", "Filterable tables", "Accessible components"]
  },
  {
    title: "Developer Portfolio System", status: "In progress", visual: "portfolio",
    description: "A premium personal brand site built around motion, recruiter scanning, structured SEO, and reusable design primitives.",
    stack: ["React", "Motion", "SEO", "CSS"], features: ["Dynamic sections", "Structured data", "Contact workflow"]
  },
  {
    title: "Task Flow Workspace", status: "Prototype", visual: "workspace",
    description: "A focused productivity interface inspired by modern issue trackers, with keyboard-friendly flows and tidy interaction states.",
    stack: ["React", "LocalStorage", "UX", "A11y"], features: ["Kanban layout", "Priority badges", "Persistent state"]
  }
];
const contacts = [
  ["Email", profile.email, `mailto:${profile.email}`, Mail], ["Phone", profile.phone, `tel:${profile.phone}`, Phone],
  ["LinkedIn", "mohamed-amhzoune-dev", profile.linkedin, Linkedin], ["GitHub", "mohamedamhzoune00-coder/AutoElite", profile.github, Github],
  ["Portfolio", "This website", profile.portfolio, Globe2], ["Location", profile.location, "#contact", MapPin]
].map(([label, value, href, icon]) => ({ label, value, href, icon }));

const ease = [0.22, 1, 0.36, 1];
const viewport = { once: true, amount: 0.22 };
const slideUp = { hidden: { opacity: 0, y: 28, filter: "blur(10px)" }, visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.75, ease } } };
const scaleIn = { hidden: { opacity: 0, scale: 0.96, filter: "blur(8px)" }, visible: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 0.65, ease } } };
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } } };

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target?.id) setActive(visible.target.id);
    }, { rootMargin: "-38% 0px -48% 0px", threshold: [0.16, 0.32, 0.58] });
    ids.forEach((id) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, [ids.join("|")]);
  return active;
}

function MagneticButton({ children, className = "", href, onClick, variant = "primary", download = false }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 18 });
  const springY = useSpring(y, { stiffness: 180, damping: 18 });
  const Component = href ? motion.a : motion.button;
  const move = (event) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((event.clientX - rect.left - rect.width / 2) * 0.22);
    y.set((event.clientY - rect.top - rect.height / 2) * 0.22);
  };
  return (
    <Component ref={ref} href={href} onClick={onClick} download={download || undefined} className={`magnetic-button ${variant} ${className}`} style={{ x: springX, y: springY }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }} whileTap={{ scale: 0.98 }}>
      <span>{children}</span>
    </Component>
  );
}

function AnimatedCounter({ value, suffix = "" }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const controls = animate(0, value, { duration: 1.7, ease, onUpdate: (latest) => setDisplay(Math.round(latest)) });
    return () => controls.stop();
  }, [value]);
  return <motion.span>{display}{suffix}</motion.span>;
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

function CursorEffects() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const update = (event) => setPos({ x: event.clientX, y: event.clientY });
    window.addEventListener("mousemove", update, { passive: true });
    return () => window.removeEventListener("mousemove", update);
  }, []);
  const left = useSpring(pos.x, { stiffness: 120, damping: 26 });
  const top = useSpring(pos.y, { stiffness: 120, damping: 26 });
  return <><motion.div className="mouse-glow" style={{ left, top }} /><motion.div className="cursor-ring" style={{ left, top }} /></>;
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(navItems.map((item) => item.id));
  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 18);
    handle();
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);
  useEffect(() => {
    const label = navItems.find((item) => item.id === active)?.label;
    document.title = active === "home" ? "Mohamed Amhzoune | Frontend Developer Portfolio" : `${label} | Mohamed Amhzoune`;
  }, [active]);
  const goTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }); setOpen(false); };
  return (
    <motion.header className={`navbar ${scrolled ? "is-scrolled" : ""}`} initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.65, ease }}>
      <a className="brand" href="#home"><span>MA</span><strong>Mohamed</strong></a>
      <nav className="desktop-nav" aria-label="Primary navigation">{navItems.map((item) => <button key={item.id} className={active === item.id ? "active" : ""} onClick={() => goTo(item.id)}>{item.label}</button>)}</nav>
      <div className="nav-actions">
        <MagneticButton href={profile.cvUrl} download variant="secondary" className="cv-button"><Download size={16} /> CV</MagneticButton>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setOpen((value) => !value)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      <AnimatePresence>{open && <motion.div className="mobile-nav" initial={{ opacity: 0, y: -12, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -12, filter: "blur(8px)" }}>{navItems.map((item) => <button key={item.id} className={active === item.id ? "active" : ""} onClick={() => goTo(item.id)}>{item.label}</button>)}</motion.div>}</AnimatePresence>
    </motion.header>
  );
}

function SectionHeader({ eyebrow, title, description }) {
  return <motion.div className="section-header" variants={slideUp} initial="hidden" whileInView="visible" viewport={viewport}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{description && <p>{description}</p>}</motion.div>;
}

function SkillCard({ skill }) {
  const Icon = skill.icon;
  return (
    <motion.article className="skill-card glass-card" variants={slideUp}>
      <div className="skill-top"><span className="icon-shell"><Icon size={22} /></span><div><h3>{skill.name}</h3><p>{skill.category}</p></div></div>
      <div className="skill-meta"><span>Experience level</span><strong>{skill.level}%</strong></div>
      <div className="skill-track" aria-label={`${skill.name} experience ${skill.level}%`}><motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: skill.level / 100 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 1.1, ease }} /></div>
    </motion.article>
  );
}

function TiltCard({ children, className = "" }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const move = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setRotate({ x: (0.5 - (event.clientY - rect.top) / rect.height) * 9, y: ((event.clientX - rect.left) / rect.width - 0.5) * 9 });
  };
  return <motion.div className={`tilt-card ${className}`} onMouseMove={move} onMouseLeave={() => setRotate({ x: 0, y: 0 })} animate={{ rotateX: rotate.x, rotateY: rotate.y }} transition={{ type: "spring", stiffness: 210, damping: 20 }} style={{ transformStyle: "preserve-3d" }}>{children}</motion.div>;
}

function ProjectVisual({ type }) {
  return <div className={`project-visual ${type}`} aria-hidden="true"><div className="visual-toolbar"><span /><span /><span /></div><div className="visual-grid"><span /><span /><span /><span /></div><div className="visual-chart"><i /><i /><i /><i /></div></div>;
}

function Hero() {
  return (
    <section id="home" className="hero section-pad">
      <div className="animated-gradient" />
      <div className="floating-icons" aria-hidden="true">{[Sparkles, Github, Linkedin, Mail].map((Icon, index) => <motion.span key={index} animate={{ y: [0, -16, 0], rotate: [0, 7, 0] }} transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}><Icon size={20} /></motion.span>)}</div>
      <div className="hero-inner">
        <motion.div className="hero-copy" variants={stagger} initial="hidden" animate="visible">
          <motion.span className="hero-pill" variants={slideUp}>Available for junior frontend roles</motion.span>
          <motion.p className="greeting" variants={slideUp}>{profile.greeting}</motion.p>
          <motion.h1 variants={slideUp}>{profile.name}</motion.h1>
          <motion.div className="role-line" variants={slideUp}><span>Building as a</span><motion.strong animate={{ opacity: [0, 1, 1, 0], y: [14, 0, 0, -12], filter: ["blur(8px)", "blur(0px)", "blur(0px)", "blur(8px)"] }} transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}>{profile.roles[0]}</motion.strong></motion.div>
          <motion.p className="hero-description" variants={slideUp}>{profile.summary}</motion.p>
          <motion.div className="hero-actions" variants={slideUp}><MagneticButton href="#projects">View Projects <ArrowRight size={17} /></MagneticButton><MagneticButton href={`mailto:${profile.email}`} variant="secondary">Contact Me <Mail size={17} /></MagneticButton></motion.div>
          <motion.div className="social-row" variants={slideUp}>{socials.map(({ label, href, icon: Icon }) => <a key={label} href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"><Icon size={18} /></a>)}</motion.div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92, filter: "blur(16px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 0.9, delay: 0.25, ease }}>
          <div className="avatar-orbit"><span className="orbit one" /><span className="orbit two" /><div className="avatar-card"><div className="avatar-photo-shell"><img src="assets/profile-photo.png" alt="Portrait of Mohamed Amhzoune" onError={(event) => { event.currentTarget.hidden = true; event.currentTarget.nextElementSibling.hidden = false; }} /><span className="avatar-mark" hidden>MA</span></div><p>Frontend Developer</p><small>React • Motion • UI Systems</small></div></div>
        </motion.div>
      </div>
      <motion.div className="stats-grid" variants={stagger} initial="hidden" animate="visible">{stats.map(({ label, value, suffix, icon: Icon }) => <motion.article className="stat-card glass-card" variants={slideUp} key={label}><Icon size={20} /><strong><AnimatedCounter value={value} suffix={suffix} /></strong><span>{label}</span></motion.article>)}</motion.div>
    </section>
  );
}

function Skills() {
  return <section id="skills" className="section-pad"><SectionHeader eyebrow="Technical toolkit" title="Skill cards built for quick recruiter scanning." description="Each skill is shown with category context and an animated level indicator, so the page communicates practical ability without falling into a plain checklist." /><motion.div className="skills-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>{skills.map((skill) => <SkillCard skill={skill} key={skill.name} />)}</motion.div></section>;
}

function Projects() {
  return (
    <section id="projects" className="section-pad">
      <SectionHeader eyebrow="Selected work" title="Projects designed to show product thinking." description="Cards include visual context, status, stack, features, source actions, hover motion, tilt interaction, and gradient borders." />
      <motion.div className="projects-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>{projects.map((project) => <motion.div variants={slideUp} key={project.title}><TiltCard className="project-card"><div className="project-badge">{project.status}</div><ProjectVisual type={project.visual} /><div className="project-body"><h3>{project.title}</h3><p>{project.description}</p><div className="stack-row">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><ul className="feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul><div className="project-actions"><MagneticButton href={profile.github} variant="secondary"><Github size={16} /> GitHub</MagneticButton><MagneticButton href="#"><MonitorUp size={16} /> Live Demo</MagneticButton></div></div></TiltCard></motion.div>)}</motion.div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (event) => { event.preventDefault(); setSent(true); window.setTimeout(() => setSent(false), 3600); };
  return (
    <section id="contact" className="section-pad contact-section">
      <SectionHeader eyebrow="Contact" title="A simple path from interest to interview." description="Reach out for internships, junior frontend opportunities, freelance UI work, or collaboration." />
      <div className="contact-layout">
        <motion.div className="contact-methods" variants={stagger} initial="hidden" whileInView="visible" viewport={viewport}>{contacts.map(({ label, value, href, icon: Icon }) => <motion.a className="contact-method glass-card" href={href} variants={slideUp} key={label}><span className="icon-shell"><Icon size={20} /></span><span><small>{label}</small><strong>{value}</strong></span></motion.a>)}</motion.div>
        <motion.form className="contact-form glass-card" onSubmit={submit} variants={scaleIn} initial="hidden" whileInView="visible" viewport={viewport}>
          <label>Name<input required type="text" name="name" placeholder="Your name" /></label>
          <label>Email<input required type="email" name="email" placeholder="you@example.com" /></label>
          <label>Message<textarea required name="message" rows="5" placeholder="Tell me about the role or project." /></label>
          <MagneticButton className="form-submit"><Send size={17} /> Send Message</MagneticButton>
          <AnimatePresence>{sent && <motion.div className="success-message" initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.96 }}><CheckCircle2 size={20} /> Message ready. Thanks for reaching out.</motion.div>}</AnimatePresence>
        </motion.form>
      </div>
    </section>
  );
}

function App() {
  return <><ScrollProgress /><CursorEffects /><Navbar /><motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}><Hero /><Skills /><Projects /><Contact /></motion.main><footer><span>Mohamed Amhzoune</span><span>Built with React, Framer Motion, and careful frontend craft.</span></footer></>;
}

createRoot(document.getElementById("root")).render(<App />);
