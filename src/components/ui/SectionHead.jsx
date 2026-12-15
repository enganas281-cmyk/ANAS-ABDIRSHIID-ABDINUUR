import Reveal from "./Reveal.jsx";

export default function SectionHead({ k, t, hl, p }) {
  return (
    <Reveal cls="sec-h">
      {k && <div className="lab">{k}</div>}
      <h2>
        {t} <span className="g">{hl}</span>
      </h2>
      {p && <p>{p}</p>}
    </Reveal>
  );
}
