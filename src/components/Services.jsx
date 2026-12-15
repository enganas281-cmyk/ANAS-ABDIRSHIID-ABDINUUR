import { DATA } from "../data/portfolio.js";
import Reveal from "./ui/Reveal.jsx";
import SectionHead from "./ui/SectionHead.jsx";
import Cards from "./ui/Cards.jsx";

const STEPS = [
  ["Understand", "Clarify the goals, users and requirements."],
  ["Design", "Plan the structure, interface and technology."],
  ["Build", "Develop clean, maintainable code."],
  ["Deliver", "Launch, document and keep improving."],
];

export default function Services() {
  const e = DATA.education;
  const detail = [e.institution, e.field, e.period].filter(Boolean).join(" · ");
  return (
    <section id="services">
      <div className="wrap">
        <SectionHead k="MY SERVICES" t="What" hl="I Do" p="Professional development services, from first idea to finished product." />
        <Cards items={DATA.services} />
        <div style={{ height: 64 }} />
        <SectionHead k="HOW I WORK" t="My" hl="Process" />
        <div className="steps">
          {STEPS.map(([t, d], k) => (
            <Reveal key={t} d={k * 90}>
              <div className="glass step"><b>{k + 1}</b><h3>{t}</h3><p>{d}</p></div>
            </Reveal>
          ))}
        </div>
        <div style={{ height: 64 }} />
        <SectionHead k="EDUCATION" t="My" hl="Education" />
        <Reveal cls="x">
          <div className="glass edu">
            <div className="ic" style={{ margin: 0, flex: "none" }}>🎓</div>
            <div>
              <h3>{e.level}</h3>
              {detail && <p>{detail}</p>}
              {e.summary && <p>{e.summary}</p>}
              <div className="tags">{DATA.focus.map((x) => <span key={x.t}>{x.t}</span>)}</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
