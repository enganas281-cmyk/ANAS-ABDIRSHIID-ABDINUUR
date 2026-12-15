import Reveal from "./Reveal.jsx";
import Tilt from "./Tilt.jsx";

export default function Cards({ items }) {
  return (
    <div className="grid">
      {items.map((s, k) => (
        <Reveal key={k} d={k * 80}>
          <Tilt cls="glass card">
            <div className="ic">{s.i}</div>
            <h3>{s.t}</h3>
            <p>{s.d}</p>
          </Tilt>
        </Reveal>
      ))}
    </div>
  );
}
