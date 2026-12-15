import { DATA } from "../data/portfolio.js";
import Reveal from "./ui/Reveal.jsx";

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="about2">
          <Reveal>
            <div className="blobimg"><img src={DATA.photo} alt={DATA.name} /></div>
          </Reveal>
          <Reveal>
            <div className="lab" style={{ textAlign: "left" }}>ABOUT ME</div>
            <h2 style={{ fontSize: "clamp(28px,4vw,42px)", marginBottom: 16 }}>
              Turning Ideas Into <span className="g">Digital Reality</span>
            </h2>
            {DATA.about.map((p, k) => <p key={k}>{p}</p>)}
            <div className="minis">
              {DATA.focus.map((x) => (
                <div key={x.t} className="glass mini"><span>{x.i}</span>{x.t}</div>
              ))}
            </div>
            <div className="row" style={{ marginTop: 0 }}>
              <a href="#contact" className="btn p">Hire Me →</a>
              <a href={DATA.cvUrl} download={DATA.cvName} className="btn">Download CV ↓</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
