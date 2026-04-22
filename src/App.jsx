import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Contact"];

const SKILLS = [
  { category: "Programming", items: ["C / C++", "Python", "Java", "Assembly (x86)"] },
  { category: "Hardware & Systems", items: ["Circuit Design", "Microcontrollers", "Arduino", "Raspberry Pi"] },
  { category: "Software Engineering", items: ["Data Structures", "Algorithms", "OOP", "Version Control (Git)"] },
  { category: "Embedded & IoT", items: ["FPGA Basics", "Serial Communication", "Sensor Integration", "PCB Prototyping"] },
];

const PROJECTS = [
  {
    title: "Crypto Pulse Dashboard",
    desc: "Real-time cryptocurrency data visualization platform. Engineered with React.js using Context API for state management and custom hooks for live-data fetching.",
    tags: ["React.js", "Context API", "Crypto API"],
    year: "2025",
    link: "https://crypto-pulse-mu-lyart.vercel.app",
  },
  {
    title: "Student Enrollment UI",
    desc: "A responsive laboratory user interface designed for student enrollment, featuring state-driven web forms and secure authentication flows.",
    tags: ["UI/UX", "JavaScript", "Frontend"],
    year: "2025",
    link: "https://enrollment-ui-portal-eight.vercel.app",
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, visible];
}

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 2.5rem", height: "64px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(255,255,255,0.95)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid #e8e8e8" : "none",
      transition: "all 0.3s ease",
    }}>
      <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: "1.2rem", letterSpacing: "-0.02em", color: "#111" }}>
        AA<span style={{ color: "#2563eb" }}>.</span>
      </span>
      <div style={{ display: "flex", gap: "2.5rem" }}>
        {NAV_LINKS.map(link => (
          <button key={link} onClick={() => scrollTo(link)}
            style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "#444", letterSpacing: "0.02em", fontWeight: 500, padding: 0 }}>
            {link}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Hero() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);
  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "center", alignItems: "center", padding: "0 2.5rem",
      background: "#ffffff", position: "relative", overflow: "hidden",
    }}>
      <div style={{ maxWidth: "720px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)", transition: "all 0.8s cubic-bezier(0.22,1,0.36,1)" }}>
        <div style={{ marginBottom: "1.5rem" }}>
          <img
            src="/me.jpg"
            alt="Allen Andrei"
            style={{ width: "90px", height: "90px", borderRadius: "50%", objectFit: "cover", border: "2px solid #2563eb" }}
          />
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "#2563eb", fontWeight: 600, marginBottom: "1.25rem" }}>
          Computer Engineering Student
        </p>
        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2.8rem, 6vw, 5rem)", lineHeight: 1.1, color: "#0f172a", margin: "0 0 1.5rem", letterSpacing: "-0.03em" }}>
          Allen Andrei<br />
          <span style={{ color: "#2563eb" }}>S. Francial</span>
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1.1rem", color: "#64748b", lineHeight: 1.75, maxWidth: "560px", margin: "0 auto 2.5rem" }}>
          Bridging the gap between hardware and software — designing systems that think, sense, and act. Passionate about embedded systems, algorithms, and building things that actually work.
        </p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
          <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            style={{ padding: "0.75rem 1.75rem", background: "#2563eb", color: "#fff", border: "none", borderRadius: "8px", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer", letterSpacing: "0.01em" }}
            onMouseEnter={e => e.target.style.background = "#1d4ed8"}
            onMouseLeave={e => e.target.style.background = "#2563eb"}>
            View Projects
          </button>
          <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            style={{ padding: "0.75rem 1.75rem", background: "transparent", color: "#2563eb", border: "1.5px solid #2563eb", borderRadius: "8px", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", fontWeight: 600, cursor: "pointer", letterSpacing: "0.01em" }}
            onMouseEnter={e => { e.target.style.background = "#eff6ff"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; }}>
            Get in Touch
          </button>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.4rem", opacity: 0.4 }}>
        <div style={{ width: "1px", height: "40px", background: "#2563eb", animation: "pulse 2s infinite" }} />
        <style>{`@keyframes pulse { 0%,100%{opacity:0.4} 50%{opacity:1} }`}</style>
      </div>
    </section>
  );
}

function About() {
  const [ref, visible] = useInView();
  return (
    <section id="about" ref={ref} style={{ padding: "7rem 2.5rem", background: "#fff" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(32px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}>
        <SectionLabel centered>About</SectionLabel>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#0f172a", margin: "0 0 1.5rem", letterSpacing: "-0.02em", lineHeight: 1.2 }}>
          Hardware meets software — that's where I live.
        </h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#475569", lineHeight: 1.8, fontSize: "1rem", marginBottom: "1.25rem" }}>
          I'm Allen, a Computer Engineering student with a deep curiosity for how machines work — from transistors to algorithms. My training sits right at the intersection of electrical engineering and computer science.
        </p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#475569", lineHeight: 1.8, fontSize: "1rem" }}>
          Whether it's designing circuits, writing low-level code, or building full systems from scratch, I enjoy the challenge of making ideas tangible. I'm always learning, always building.
        </p>
      </div>
    </section>
  );
}

function Skills() {
  const [ref, visible] = useInView();
  return (
    <section id="skills" ref={ref} style={{ padding: "7rem 2.5rem", background: "#fff" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", textAlign: "center", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(32px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}>
        <SectionLabel centered>Skills</SectionLabel>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: "#0f172a", margin: "0 0 3rem", letterSpacing: "-0.02em" }}>
          What I work with
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
          {SKILLS.map((group, i) => (
            <div key={group.category} style={{ background: "#fff", borderRadius: "14px", padding: "2rem", border: "1px solid #e2e8f0", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: `all 0.6s cubic-bezier(0.22,1,0.36,1) ${i * 0.1}s` }}>
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "0.6rem", marginBottom: "1.25rem" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#2563eb" }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: "0.85rem", color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.06em" }}>{group.category}</span>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: "0.6rem" }}>
                {group.items.map(item => (
                  <li key={item} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#475569" }}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [ref, visible] = useInView();
  return (
    <section id="projects" ref={ref} style={{ padding: "7rem 2.5rem", background: "#fff" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", textAlign: "center", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(32px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}>
        <SectionLabel centered>Projects</SectionLabel>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: "#0f172a", margin: "0 0 3rem", letterSpacing: "-0.02em" }}>
          Things I've built
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
          {PROJECTS.map((proj, i) => (
            <div key={proj.title}
              style={{ background: "#fff", borderRadius: "14px", padding: "2.5rem", border: "1px solid #e2e8f0", cursor: "default", transition: "all 0.25s ease", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transitionDelay: `${i * 0.1}s`, display: "flex", flexDirection: "column" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#93c5fd"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(37,99,235,0.08)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "0.5rem" }}>
                <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "1.3rem", color: "#0f172a", margin: 0, lineHeight: 1.3 }}>{proj.title}</h3>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "#94a3b8", marginTop: "0.4rem" }}>{proj.year}</span>
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", color: "#64748b", lineHeight: 1.7, margin: "1rem 0 1.5rem", flex: 1 }}>{proj.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem", marginBottom: "1.25rem" }}>
                {proj.tags.map(tag => (
                  <span key={tag} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", color: "#2563eb", background: "#eff6ff", padding: "0.3rem 0.8rem", borderRadius: "999px", fontWeight: 600 }}>{tag}</span>
                ))}
              </div>
              <a href={proj.link} target="_blank" rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.4rem", padding: "0.55rem 1.2rem", background: "#0f172a", color: "#fff", borderRadius: "8px", fontSize: "0.8rem", fontWeight: 600, textDecoration: "none", transition: "background 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background = "#2563eb"}
                onMouseLeave={e => e.currentTarget.style.background = "#0f172a"}>
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                  <polyline points="15 3 21 3 21 9"/>
                  <line x1="10" y1="14" x2="21" y2="3"/>
                </svg>
                Live Demo
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [ref, visible] = useInView();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const handleSend = () => {
    if (form.name && form.email && form.message) setSent(true);
  };
  return (
    <section id="contact" ref={ref} style={{ padding: "7rem 2.5rem", background: "#fff" }}>
      <div style={{ maxWidth: "600px", margin: "0 auto", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(32px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)", textAlign: "center" }}>
        <SectionLabel centered>Contact</SectionLabel>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", color: "#0f172a", margin: "0 0 1rem", letterSpacing: "-0.02em" }}>
          Let's work together
        </h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#64748b", fontSize: "1rem", marginBottom: "2.5rem", lineHeight: 1.7 }}>
          Have a project in mind or just want to connect? I'm always open to new opportunities and collaborations.
        </p>
        {sent ? (
          <div style={{ padding: "2rem", background: "#eff6ff", borderRadius: "14px", fontFamily: "'DM Sans', sans-serif", color: "#2563eb", fontWeight: 600 }}>
            ✓ Message sent! I'll get back to you soon.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", textAlign: "left" }}>
            {[
              { key: "name", label: "Name", type: "text", placeholder: "Your name" },
              { key: "email", label: "Email", type: "email", placeholder: "your@email.com" },
            ].map(field => (
              <div key={field.key}>
                <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: "#374151", letterSpacing: "0.04em", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>{field.label}</label>
                <input type={field.type} placeholder={field.placeholder} value={form[field.key]}
                  onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                  style={{ width: "100%", padding: "0.75rem 1rem", border: "1.5px solid #e2e8f0", borderRadius: "8px", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#0f172a", outline: "none", boxSizing: "border-box", background: "#fff" }}
                  onFocus={e => e.target.style.borderColor = "#2563eb"}
                  onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
              </div>
            ))}
            <div>
              <label style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: "#374151", letterSpacing: "0.04em", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>Message</label>
              <textarea placeholder="Tell me about your project..." rows={5} value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                style={{ width: "100%", padding: "0.75rem 1rem", border: "1.5px solid #e2e8f0", borderRadius: "8px", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#0f172a", outline: "none", boxSizing: "border-box", resize: "vertical", background: "#fff" }}
                onFocus={e => e.target.style.borderColor = "#2563eb"}
                onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
            </div>
            <button onClick={handleSend}
              style={{ padding: "0.85rem", background: "#2563eb", color: "#fff", border: "none", borderRadius: "8px", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", fontWeight: 700, cursor: "pointer" }}
              onMouseEnter={e => e.target.style.background = "#1d4ed8"}
              onMouseLeave={e => e.target.style.background = "#2563eb"}>
              Send Message
            </button>
          </div>
        )}
        <div style={{ marginTop: "3rem", display: "flex", justifyContent: "center", gap: "1.5rem" }}>
          <a href="https://github.com/Flaize32" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#2563eb", fontWeight: 600, textDecoration: "none", borderBottom: "1px solid transparent" }}
            onMouseEnter={e => e.target.style.borderBottomColor = "#2563eb"}
            onMouseLeave={e => e.target.style.borderBottomColor = "transparent"}>GitHub</a>
          <a href="https://www.linkedin.com/in/allen-andrei-francial-b11506405/" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#2563eb", fontWeight: 600, textDecoration: "none", borderBottom: "1px solid transparent" }}
            onMouseEnter={e => e.target.style.borderBottomColor = "#2563eb"}
            onMouseLeave={e => e.target.style.borderBottomColor = "transparent"}>LinkedIn</a>
          <a href="mailto:allenfrancial2003@gmail.com"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", color: "#2563eb", fontWeight: 600, textDecoration: "none", borderBottom: "1px solid transparent" }}
            onMouseEnter={e => e.target.style.borderBottomColor = "#2563eb"}
            onMouseLeave={e => e.target.style.borderBottomColor = "transparent"}>Email</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ padding: "2rem 2.5rem", background: "#0f172a", textAlign: "center" }}>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#475569", margin: 0 }}>
        © {new Date().getFullYear()} Allen Andrei S. Francial · Computer Engineering Student
      </p>
    </footer>
  );
}

function SectionLabel({ children, centered }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem", justifyContent: centered ? "center" : "flex-start" }}>
      <div style={{ width: "28px", height: "2px", background: "#2563eb" }} />
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem", fontWeight: 700, color: "#2563eb", letterSpacing: "0.12em", textTransform: "uppercase" }}>{children}</span>
      {centered && <div style={{ width: "28px", height: "2px", background: "#2563eb" }} />}
    </div>
  );
}

export default function Portfolio() {
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:wght@400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  return (
    <div style={{ margin: 0, padding: 0, background: "#fff" }}>
      <NavBar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}