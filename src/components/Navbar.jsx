import { useEffect, useState } from "react";
import { DATA, NAV } from "../data/portfolio.js";

const readTheme = () => {
  try { return localStorage.getItem("theme"); } catch { return null; }
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState("Home");
  const [dark, setDark] = useState(() => {
    const t = readTheme();
    return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* storage unavailable */ }
  }, [dark]);

  useEffect(() => {
    const f = () => {
      let c = "Home";
      NAV.forEach((n) => {
        const e = document.getElementById(n.toLowerCase());
        if (e && e.getBoundingClientRect().top < 160) c = n;
      });
      setOn(c);
    };
    addEventListener("scroll", f, { passive: true });
    f();
    return () => removeEventListener("scroll", f);
  }, []);

  useEffect(() => {
    if (!open) return;
    const away = (e) => { if (!e.target.closest("nav")) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("click", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <nav>
      <div className="in glass">
        <a href="#home" className="logo"><span className="g">Anas</span>.</a>
        <div className={"links" + (open ? " open" : "")}>
          {NAV.map((n) => (
            <a key={n} href={"#" + n.toLowerCase()} className={"l" + (on === n ? " on" : "")} onClick={() => setOpen(false)}>
              {n}
            </a>
          ))}
          <a href={DATA.cvUrl} download={DATA.cvName} className="btn p sm">Download CV</a>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="ib" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={() => setDark(!dark)}>
            {dark ? "☀" : "☾"}
          </button>
          <button className="ib burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </nav>
  );
}
