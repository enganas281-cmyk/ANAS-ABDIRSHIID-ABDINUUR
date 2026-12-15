import { DATA } from "../data/portfolio.js";
import Reveal from "./ui/Reveal.jsx";
import Tilt from "./ui/Tilt.jsx";
import SectionHead from "./ui/SectionHead.jsx";

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <SectionHead k="MY SKILLS" t="Technical Skills &" hl="Expertise" p="The languages, frameworks and tools I use to build web, software and mobile applications." />
        <div className="grid">
          {DATA.skills.map((g, k) => (
            <Reveal key={g.t} d={k * 80}>
              <Tilt cls="glass card skill">
                <div className="ic">{g.i}</div>
                <h3>{g.t}</h3>
                <p>{g.d}</p>
                <div className="tags">
                  {g.items.map((x) => <span key={x}>{x}</span>)}
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
