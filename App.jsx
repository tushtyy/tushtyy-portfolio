import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Sparkles,
  Code2,
  Palette,
  Heart,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";


const projects = [
  {
    number: "01",
    title: "FoodShare Tracker",
    category: "Software Development",
    description: "A food bank management system for tracking donations, managing inventory, maintaining client records and coordinating volunteers. Achieved 493 passing automated tests with 96% code coverage.",
    tags: ["Python", "Streamlit", "Pytest", "JSON"],
    color: "project-rose",
    link: "#",
  },
  {
    number: "02",
    title: "MedTrack Pro",
    category: "Mobile App Development",
    description: "A medication management application designed for patients and doctors, featuring medication reminders and tracking functionalities to support treatment management.",
    tags: ["Kotlin", "Android", "Mobile Development"],
    color: "project-cream",
    link: "#",
  },
  {
    number: "03",
    title: "Flappy Birb",
    category: "Game Development",
    description: "An interactive Flappy Bird-inspired web game featuring player controls, game mechanics and custom visual styling to recreate the classic arcade experience.",
    tags: ["TypeScript", "Haskell", "CSS"],
    color: "project-lilac",
    link: "#",
  },
  {
    number: "04",
    title: "BNF-to-Haskell Parser Generator",
    category: "Web Development",
    description: "A web-based parser generator that converts BNF grammars into executable Haskell parser code, featuring grammar validation, error detection and code generation.",
    tags: ["Haskell", "TypeScript", "HTML", "CSS"],
    color: "project-rose",
    link: "#",
  },
  {
    number: "05",
    title: "Optimal Double Sampling X-bar Control Chart",
    category: "Final Year Project",
    description: "Developing an interactive web-based system to optimise Double Sampling X-bar Control Charts, combining statistical calculations, mathematical optimisation and user-friendly interface design.",
    tags: ["Statistical Process Control", "Optimisation", "Web Development"],
    color: "project-cream",
    link: "#",
  },
];

const skills = [
  "Python", "Java", "JavaScript", "HTML", "CSS", "Haskell", "React", 
  "SQL", "Git/GitHub", "Figma",
];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("cream-theme", !dark);
    return () => document.body.classList.remove("cream-theme");
  }, [dark]);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    ["About", "#about"],
    ["Journey", "#journey"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="site-wrapper">
      {/* Navigation */}
      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
        <a href="#home" className="brand" onClick={closeMenu}>
          Tushty<span>.</span> Arora
        </a>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          {navLinks.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label="Toggle colour theme"
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero section-padding" id="home">
          <div className="hero-decoration cherry-one">✳</div>
          <div className="hero-decoration cherry-two">✧</div>
          

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <p className="eyebrow">
              <span className="status-dot" />
              Meet me!
            </p>

            <h1>
              Hi, I'm <br />
              <span className="hero-name">TUSHTY </span>
               Arora
              
            </h1>

            <p className="hero-description">
              A curious mind building things and
              collecting ideas along the way.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="button button-primary">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a href="#about" className="button button-secondary">
                Get to know me
              </a>
            </div>
          </motion.div>

          <a href="#about" className="scroll-indicator">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>

          <div className="hero-orbit">
            <span>✳</span>
          </div>
        </section>

        {/* About */}
        <section className="about section-padding" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 — WHO AM I?</p>
            <h2>About <em>me.</em></h2>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">
                Learning, experimenting and building
              </p>
              <p>
                Computer Science undergraduate at Monash University Malaysia with 
                skills in programming, software development, data science.
                A proactive team player with leadership experience, 
                eager to apply technical skills to real-world challenges 
                and gain industry experience.
              </p>
              <p>
                one bug (and breakthrough) at a time.
              </p>
              <div className="signature">Regards, Tushty ♡</div>
            </div>

            <div className="about-cards">
              <div className="mini-card card-pink">
                <Sparkles size={23} />
                <h3>Always curious</h3>
                <p>Forever collecting ideas and asking questions.</p>
              </div>
              <div className="mini-card card-cream">
                <Palette size={23} />
                <h3>Creative</h3>
                <p>Finding beauty in the little things.</p>
              </div>
              <div className="mini-card card-wine">
                <Code2 size={23} />
                <h3>Tech enthusiast</h3>
                <p>Turning coffee-fuelled ideas into code.</p>
              </div>
              <div className="mini-card card-outline">
                <Heart size={23} />
                <h3>Currently...</h3>
                <p>Learning, building, and figuring it all out.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="skills section-padding">
          <div className="section-heading">
            <p className="eyebrow">02 — TOOLKIT</p>
            <h2>My <em>Tech Stack.</em></h2>
          </div>

          <p className="section-intro">
            A growing collection of tools, technologies, and skills.
          </p>

          <div className="skill-list">
            {skills.map((skill, index) => (
              <motion.div
                className="skill-pill"
                key={skill}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
              >
                <span>✳</span> {skill}
              </motion.div>
            ))}
          </div>
          <p className="small-note">
            * And learning more!
          </p>
        </section>

        {/* Journey */}
        <section className="journey section-padding" id="journey">
          <div className="section-heading">
            <p className="eyebrow">03 — THE PLOT SO FAR</p>
            <h2>My <em>journey.</em></h2>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot">✳</span>
              <div className="timeline-content">
                <span className="timeline-date">THE BEGINNING</span>
                <h3>Where it all started</h3>
                <p>
                  Delhi Public School (DPS)
                  CBSE – All India Senior School Certificate Examination (Grade XII) | 2024

                </p>
                <p>
                  Monash University Malaysia
                  Bachelor of Computer Science | 2024 – 2027(Expected)
                </p>
                <p>
                  Started my journey in Computer Science, exploring programming,
                  algorithms, data science, databases while 
                  building a foundation in software development.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-dot">✳</span>
              <div className="timeline-content">
                <span className="timeline-date">THE LEARNING ERA</span>
                <h3>Learning and exploring</h3>
                <p>
                  CyberHack Club – Monash University Malaysia
                  Head of Publicity | 2024 – 2025
                </p>

                <p>Law Firm – Malaysia
                   Part-Time Administrative Assistant | April – June 2024
                </p>
                
                <p>
                    Robin Hood Army – India
                    Volunteer | 2021 – 2023
                </p>                
                <p>
                  
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-dot">✳</span>
              <div className="timeline-content">
                <span className="timeline-date">RIGHT NOW</span>
                <h3>Building what's next</h3>
                <p>
                  Currently undertaking a 3-month internship at Simbiotik Technologies,
                  gaining industry experience and developing my skills through hands-on 
                  projects in software development alongside.
    

                  Always learning, building and growing!

                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="projects section-padding" id="projects">
          <div className="section-heading">
            <p className="eyebrow">04 — A FEW THINGS I'VE MADE</p>
            <h2>Made with a little <em>curiosity.</em></h2>
          </div>

          <p className="section-intro">
            A collection of experiments, ideas, thoughts.
          </p>

          <div className="project-grid">
            {projects.map((project) => (
              <motion.article
                key={project.number}
                className="project-card"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.25 }}
                onClick={() => setActiveProject(project)}
              >
                <div className={`project-art ${project.color}`}>
                  <span className="project-number">{project.number}</span>
                  <span className="project-art-symbol">✳</span>
                  <span className="project-open">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
                <div className="project-info">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
          <p className="small-note">
            * Click a project card to see its details. 
          </p>
        </section>

        {/* Contact */}
        <section className="contact section-padding" id="contact">
          <div className="contact-decoration">♡</div>
          <p className="eyebrow">05 — CONTACT ME</p>
          <h2>Let's make something <em>together.</em></h2>
          <p>
            My inbox is always open.
          </p>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=tushtyyy@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="button button-primary"
          >
            Say hello <Mail size={17} />
          </a>

          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              <Code2 size={19} />
            </a>
            <a href="https://www.linkedin.com/in/tushty-arora-b53a03375?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noreferrer">
              <ArrowUpRight size={19} />
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>♡ . ♡ . ♡</p>
        <span>© {new Date().getFullYear()} Tushty Arora</span>
      </footer>

      {/* Project popup */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              className="project-modal"
              initial={{ opacity: 0, y: 25, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.97 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
              >
                <X />
              </button>
              <p className="eyebrow">{activeProject.category}</p>
              <h2>{activeProject.title}</h2>
              <p>{activeProject.description}</p>
              <div className="project-tags">
                {activeProject.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
