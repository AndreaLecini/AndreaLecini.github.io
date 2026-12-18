
import "./App.css";

const allProjects = [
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
  {
    number: "04",
    title: "Belief State",
    type: "RESEARCH & DEVELOPMENT",
    date: "10/2026",
    description:
      "Master's thesis on LLM-driven NPCs implementing Skyrim Mantella with structured memory for improved persistence and coherence, improving believability by 28%.",
    tools: "Creation Kit · LLMs · LangGraph · Python · Graph databases",
    image: "/images/belief-state.png",
  },
  {
    number: "05",
    title: "Beyond the Visuals",
    type: "RESEARCH & DEVELOPMENT",
    date: "06/2025",
    description:
      "Research on game sound design, sound FX pipelines, soundscapes, and sonic coherence. Tested on Venci Adventure, boosting player scores by 20%+ with audio feedback.",
    tools: "Unity · FMOD · Audacity",
    image: "/images/beyond-visuals.png",
  },
  {
    number: "06",
    title: "NEW PROJECT 01",
    type: "GAME DEVELOPMENT",
    date: "2025",
    description: "Add your project description here.",
    tools: "Add your technologies here",
    image: "/images/project-06.png",
  },
  {
    number: "07",
    title: "NEW PROJECT 02",
    type: "GAME DEVELOPMENT",
    date: "2025",
    description: "Add your project description here.",
    tools: "Add your technologies here",
    image: "/images/project-07.png",
  },
];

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

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="art-wrap">
        <div className="project-art">
          <img src={project.image} alt={project.title} />
        </div>
        <span className="art-tag">{project.type}</span>
      </div>

      <div className="project-copy">
        <div className="project-heading">
          <h3>{project.title}</h3>
          <span className="project-date">{project.date}</span>
        </div>

        <p className="project-description">{project.description}</p>

        <div className="project-bottom">
          <p className="tools">
            <span>TECHNOLOGIES:</span> {project.tools}
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <>
      <Navbar />

      <main className="projects-page">
        <section className="section">
          <div className="section-top">
            <div>
              <p className="eyebrow">MY PORTFOLIO</p>
              <h2>All <span>Projects.</span></h2>
            </div>
            <span className="section-note">07 PROJECTS</span>
          </div>

          <p className="projects-intro">
            A collection of games, experiments, research and interactive
            experiences I've worked on.
          </p>

          <div className="all-projects-grid">
            {allProjects.map((project) => (
              <ProjectCard key={project.number} project={project} />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        © ANDREA LECINI · HIDEONSHROUD
      </footer>
    </>
  );
}
