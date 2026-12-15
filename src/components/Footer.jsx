import { DATA, NAV, SOCIALS } from "../data/portfolio.js";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="glass">
          <div className="gr">
            <div>
              <div className="logo g">{DATA.name}</div>
              <p style={{ color: "var(--muted)" }}>{DATA.title}</p>
              <a className="btn p sm" href={DATA.cvUrl} download={DATA.cvName}>Download CV ↓</a>
            </div>
            <div>
              <strong>Quick links</strong>
              {NAV.map((n) => <a key={n} href={"#" + n.toLowerCase()}>{n}</a>)}
            </div>
            <div>
              <strong>Contact</strong>
              <a href={"mailto:" + DATA.email}>{DATA.email}</a>
              {SOCIALS.filter((s) => s.u.startsWith("http")).map((s) => (
                <a key={s.n} href={s.u} target="_blank" rel="noopener noreferrer">{s.n}</a>
              ))}
            </div>
          </div>
          <div className="copy">
            © {new Date().getFullYear()} {DATA.name}. All rights reserved.
            {" "}<a href="#home" className="totop">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
