import "./App.css";

const featuredProjects = [
  {
    number: "01",
    title: "Cold Trail",
    type: "IN-ENGINE FOOTAGE",
    date: "07/2026",
    description:
      "A real-time environment built to see how far photorealism can be pushed while staying fully interactive.",
    tools: "Unreal Engine 5 · Nanite · Lumen · Blender · Gaussian Splatting · MetaHuman",
    image: "/images/cold-trail.png",
  },
  {
    number: "02",
    title: "Core Protocol",
    type: "GAMEPLAY FOOTAGE",
    date: "09/2025",
    description:
      "2D platformer where you play as a small robot exploring different planets with changing mechanics.",
    tools: "Unity · Aseprite · Tilemap",
    image: "/images/core-protocol.png",
  },
  {
    number: "03",
    title: "Pumpkin",
    type: "RENDERED FOOTAGE",
    date: "02/2026",
    description:
      "A short interactive film narrating themes of resilience, loss and rebirth through the perspective of an animated pumpkin.",
    tools: "Unity · Blender · After Effects",
    image: "/images/pumpkin.png",
  },
];

const researchProjects = [
  {
    title: "Belief State",
    date: "10/2026",
    description:
      "Master's thesis on LLM-driven NPC's implementing Skyrim Mantella with a structured memory for improved persistency and coherence, this improved believability by 28%.",
    tools: "Creation Kit · LLMs · LangGraph · Python · Graph databases",
    image: "/images/belief-state.png",
  },
  {
    title: "Beyond the Visuals",
    date: "06/2025",
    description:
      "Research on game sound design—Sound FX pipelines, soundscapes, and sonic coherence. Tested on Venci Adventure, boosting player scores by 20%+ with audio feedback.",
    tools: "Unity · FMOD · Audacity",
    image: "/images/beyond-visuals.png",
  },
];

function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>;
}

function ProjectArtwork({ image, label }) {
  return (
    <div className="project-art">
      <img src={image} alt={label} />
    </div>
  );
}

function ProjectCard({ project, featured = false }) {
  return (
    <article className={`project-card ${featured ? "featured-card" : ""}`}>
      <div className="art-wrap">
        <ProjectArtwork image={project.image} label={project.title} />
        <span className="art-tag">{project.type || "PROJECT / RESEARCH"}</span>
      </div>
      <div className="project-copy">
        <div className="project-heading">
          <h3>{project.title}</h3>
          <span className="project-date">{project.date}</span>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="project-bottom">
          <p className="tools"><span>TECHNOLOGIES:</span> {project.tools}</p>
          <a href="#contact" className="text-link">View Project <span>↗</span></a>
        </div>
      </div>
    </article>
  );
}

function Navbar() {
  return (
    <header className="navbar">
      <a className="brand" href="/">ANDREA LECINI</a>
      <nav aria-label="Main navigation">
        <a href="/">Home</a>
        <a href="/projects">Projects</a>
        <a href="/#about">About</a>
        <a href="/#contact">Contact</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-backdrop" />
      <div className="hero-content">
        <Eyebrow>GAME DESIGNER | GAME DEVELOPER</Eyebrow>
        <h1>
          BUILDING WORLDS.<br />
          CREATING<br />
          <span>EXPERIENCES.</span>
        </h1>
        <p className="hero-intro">
          Game Developer &amp; Technical Artist crafting gameplay, 3D
          animation, and interactive worlds.
        </p>
        <div className="hero-actions">
          <a className="button-primary" href="#projects">EXPLORE MY WORK <span>↗</span></a>
          <a className="button-quiet" href="#contact">GET IN TOUCH <span>↗</span></a>
        </div>
      </div>
      <div className="hero-meta">
        <p><strong>ANDREA LECINI</strong><br />aka HideOnShroud</p>
        <p>WORLDS START WITH AN IDEA.</p>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <>
      <section className="section selected-section" id="projects">
        <div className="section-top">
          <div>
            <Eyebrow>01 / SELECTED WORK</Eyebrow>
            <h2>Concepts in Motion</h2>
          </div>
          <span className="section-note">PROJECT SHOWCASE</span>
        </div>
        <div className="featured-project">
          <ProjectCard project={featuredProjects[0]} featured />
        </div>
        <div className="project-grid">
          {featuredProjects.slice(1).map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section className="section research-section">
        <div className="section-top">
          <div>
            <Eyebrow>02 / SOME RESEARCH</Eyebrow>
            <h2>Research &amp; Development</h2>
          </div>
          <span className="section-note">RESEARCH SHOWCASE</span>
        </div>
        <div className="research-grid">
          {researchProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>
    </>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <Eyebrow>03 / BEHIND THE WORLDS</Eyebrow>
      <div className="about-intro">
        <div>
          <h2>A player's curiosity.<br />A developer's mindset.</h2>
          <p className="signature">ANDREA LECINI / HIDEONSHROUD</p>
        </div>
        <div className="about-copy">
          <p>
            I'm Andrea, a Media Engineering graduate and game developer
            building interactive worlds across gameplay, code, and 3D animation.
          </p>
          <p>
            I explore the space between design, gameplay, technology and
            interactive worlds — turning curiosity into experiences that
            invite people to play.
          </p>
        </div>
      </div>
      <div className="skills">
        <p className="skills-label">SKILLS &amp; TOOLS</p>
        <div className="skill-list">
          {["Unity", "Unreal Engine", "C#", "Blender"].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section contact-inner">
        <Eyebrow>04 / NEXT CHAPTER</Eyebrow>
        <h2>LET'S CREATE<br />SOMETHING GREAT.</h2>
        <p className="contact-subtitle">Have a world in mind? Let's start a conversation.</p>
        <div className="contact-links">
          <a href="mailto:andrea.lecini02@gmail.com">
            <strong>Email</strong><span>andrea.lecini02@gmail.com</span>
          </a>
          <a href="https://github.com/AndreaLecini" target="_blank" rel="noreferrer">
            <strong>GitHub</strong><span>github.com/AndreaLecini</span>
          </a>
          <a href="https://linkedin.com/in/andrealecini" target="_blank" rel="noreferrer">
            <strong>LinkedIn</strong><span>linkedin.com/in/andrealecini</span>
          </a>
          <a href="https://hideoshroud.itch.io/" target="_blank" rel="noreferrer">
            <strong>itch.io</strong><span>hideoshroud.itch.io</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer className="footer">© ANDREA LECINI · HIDEONSHROUD</footer>
    </>
  );
}
