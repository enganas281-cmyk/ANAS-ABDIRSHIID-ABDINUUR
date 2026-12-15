import { DATA, SOCIAL_LINKS } from "../data/portfolio.js";
import Reveal from "./ui/Reveal.jsx";
import Tilt from "./ui/Tilt.jsx";
import SectionHead from "./ui/SectionHead.jsx";

const ext = { target: "_blank", rel: "noopener noreferrer" };

function ProjectCard({ p }) {
  return (
    <Tilt cls="glass card proj">
      <div className="pimg">
        {p.image ? <img src={p.image} alt={p.t} loading="lazy" /> : <span className="big">{p.icon || "💻"}</span>}
      </div>
      <div className="pb">
        <h3>{p.t}</h3>
        <p style={{ margin: "8px 0 14px" }}>{p.d}</p>
        <div className="tags">{(p.tech || []).map((t) => <span key={t}>{t}</span>)}</div>
        {(p.demo || p.github) && (
          <div className="row" style={{ marginTop: 18 }}>
            {p.demo && <a className="btn p sm" href={p.demo} {...ext}>Live Demo ↗</a>}
            {p.github && <a className="btn sm" href={p.github} {...ext}>GitHub</a>}
          </div>
        )}
      </div>
    </Tilt>
  );
}

function SlotCard({ s }) {
  return (
    <Tilt cls="glass card proj">
      <div className="pimg cat">
        <span className="ribbon">Coming soon</span>
        <span className="big">{s.i}</span>
      </div>
      <div className="pb">
        <h3>{s.c}</h3>
        <p style={{ margin: "8px 0 0" }}>Screenshots, description, technologies, source code and a live demo will appear here once this project is published.</p>
      </div>
    </Tilt>
  );
}

export default function Projects() {
  const projects = DATA.projects.slice(0, 6);
  const has = projects.length > 0;
  const gh = SOCIAL_LINKS.find((s) => s.n === "GitHub");
  return (
    <section id="projects">
      <div className="wrap">
        <SectionHead
          k="MY WORK"
          t="Featured"
          hl="Projects"
          p="Web, software and mobile projects, each with screenshots, technologies, source code and a live demo."
        />
        <div className="grid">
          {has
            ? projects.map((p, k) => <Reveal key={p.t} d={k * 90}><ProjectCard p={p} /></Reveal>)
            : DATA.projectSlots.map((s, k) => <Reveal key={s.c} d={k * 90}><SlotCard s={s} /></Reveal>)}
        </div>
        <Reveal cls="x">
          <div className="row" style={{ justifyContent: "center", marginTop: 36 }}>
            <a href="#contact" className="btn p">{has ? "Start a project with me" : "Discuss a project"}</a>
            {gh && <a href={gh.u} className="btn" {...ext}>View all on GitHub ↗</a>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
