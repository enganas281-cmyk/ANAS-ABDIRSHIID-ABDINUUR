// import { useEffect, useState } from "react";
// import { DATA, SOCIALS } from "../data/portfolio.js";
// import Tilt from "./ui/Tilt.jsx";

// export default function Hero() {
//   const [i, setI] = useState(0);
//   useEffect(() => {
//     const t = setInterval(() => setI((x) => (x + 1) % DATA.roles.length), 2200);
//     return () => clearInterval(t);
//   }, []);

//   return (
//     <section id="home" className="hero">
//       <div className="wrap">
//         <div>
//           <span className="pill glass"><i></i>University Student · Software Engineer</span>
//           <h1>
//             Hello, I’m <span className="g">{DATA.firstName}.</span>
//             <br />
//             {DATA.name}
//           </h1>
//           <h3>{DATA.title}</h3>
//           <div className="rot" key={i}>✦ {DATA.roles[i]}</div>
//           <p>{DATA.intro}</p>
//           <div className="row">
//             <a href="#contact" className="btn p">Hire Me →</a>
//             <a href={DATA.cvUrl} download={DATA.cvName} className="btn">Download CV ↓</a>
//           </div>
//           <div className="soc">
//             {SOCIALS.map((s) => (
//               <a key={s.n} className="glass" href={s.u} {...(s.u.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} aria-label={s.n}>
//                 {s.l}
//               </a>
//             ))}
//           </div>
//         </div>
//         <div className="stage">
//           <div className="ring"></div>
//           <div className="ring b" style={{ left: -30, top: -60, width: 210, height: 210 }}></div>
//           <Tilt cls="portrait" max={12}>
//             <div className="p-blob a" />
//             <div className="p-blob b" />
//             <div className="p-ring" />
//             <div className="p-circle">
//               <img src={DATA.photo} alt={DATA.name} />
//             </div>
//             <div className="chipf glass c1">🎓 University Student</div>
//             <div className="chipf glass c2">💻 Software Engineer</div>
//           </Tilt>
//           <div className="cubeWrap">
//             <div className="cube">
//               <div>⚛️</div><div>🛡️</div><div>📊</div><div>🤖</div><div>💻</div><div>🐍</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


// .....................................

import { useEffect, useState } from "react";
import { DATA, SOCIALS } from "../data/portfolio.js";
import Tilt from "./ui/Tilt.jsx";

const EXTRA_HERO_SOCIALS = [
  { n: "Facebook", l: "f", u: "https://facebook.com/your-profile" },
  { n: "LinkedIn", l: "in", u: "https://linkedin.com/in/your-profile" },
  { n: "Twitter", l: "𝕏", u: "https://twitter.com/your-handle" },
];

export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % DATA.roles.length), 2200);
    return () => clearInterval(t);
  }, []);

  const heroSocials = [
    ...SOCIALS,
    ...EXTRA_HERO_SOCIALS.filter(
      (item) => !SOCIALS.some((s) => s.n.toLowerCase() === item.n.toLowerCase())
    ),
  ];

  return (
    <section id="home" className="hero">
      <div className="wrap">
        <div>
          <span className="pill glass"><i></i>University Student · Software Engineer</span>
          <h1>
            Hello, I’m <span className="g">{DATA.firstName}.</span>
            <br />
            {DATA.name}
          </h1>
          <h3>{DATA.title}</h3>
          <div className="rot" key={i}>✦ {DATA.roles[i]}</div>
          <p>{DATA.intro}</p>
          <div className="row">
            <a href="#contact" className="btn p">Hire Me →</a>
            <a href={DATA.cvUrl} download={DATA.cvName} className="btn">Download CV ↓</a>
          </div>
          <div className="soc">
            {heroSocials.map((s) => (
              <a
                key={s.n}
                className="glass"
                href={s.u}
                aria-label={s.n}
                title={s.n}
                {...(s.u.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {s.l}
              </a>
            ))}
          </div>
        </div>
        <div className="stage">
          <div className="ring"></div>
          <div className="ring b" style={{ left: -30, top: -60, width: 210, height: 210 }}></div>
          <Tilt cls="portrait" max={12}>
            <div className="p-blob a" />
            <div className="p-blob b" />
            <div className="p-ring" />
            <div className="p-circle">
              <img src={DATA.photo} alt={DATA.name} />
            </div>
            <div className="chipf glass c1">🎓 University Student</div>
            <div className="chipf glass c2">💻 Software Engineer</div>
          </Tilt>
          <div className="cubeWrap">
            <div className="cube">
              <div>⚛️</div><div>🛡️</div><div>📊</div><div>🤖</div><div>💻</div><div>🐍</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
