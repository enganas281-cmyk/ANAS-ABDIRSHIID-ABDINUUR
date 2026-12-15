import { useState } from "react";
import { DATA, SOCIAL_LINKS } from "../data/portfolio.js";
import Reveal from "./ui/Reveal.jsx";
import SectionHead from "./ui/SectionHead.jsx";

const EMPTY = { name: "", email: "", subject: "", msg: "", hp: "" };

const validate = (f) => {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.msg.trim().length < 10) e.msg = "Your message should be at least 10 characters.";
  return e;
};

export default function Contact() {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | ok | err
  const [note, setNote] = useState("");

  const set = (k) => (e) => {
    setF({ ...f, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(DATA.email);
      setStatus("ok");
      setNote("Email address copied.");
    } catch {
      setStatus("err");
      setNote("Copy failed. My email is " + DATA.email);
    }
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (f.hp) return; // honeypot: bots fill hidden fields
    const er = validate(f);
    setErrors(er);
    if (Object.keys(er).length) {
      setStatus("err");
      setNote("Please fix the highlighted fields.");
      return;
    }
    const subject = f.subject.trim() || "Portfolio message from " + f.name.trim();
    if (DATA.formEndpoint) {
      setStatus("sending");
      setNote("Sending…");
      try {
        const r = await fetch(DATA.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name: f.name, email: f.email, subject, message: f.msg }),
        });
        if (!r.ok) throw new Error("bad response");
        setStatus("ok");
        setNote("Thank you! Your message was sent.");
        setF(EMPTY);
      } catch {
        setStatus("err");
        setNote("Sending failed. Please email me directly at " + DATA.email + ".");
      }
    } else {
      location.href =
        "mailto:" + DATA.email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(f.msg + "\n\n" + f.name + " (" + f.email + ")");
      setStatus("ok");
      setNote("Opening your email app… If nothing opens, email me at " + DATA.email + ".");
    }
  };

  const bad = (k) => (errors[k] ? "true" : "false");

  return (
    <section id="contact">
      <div className="wrap">
        <SectionHead k="CONTACT" t="Let’s Work" hl="Together" p={"Have a project, idea or opportunity? Email me at " + DATA.email + " or use the form below."} />
        <div className="contact-row">
          <a className="btn p" href={"mailto:" + DATA.email}>✉ Email Me</a>
          <button type="button" className="btn" onClick={copy}>Copy Email</button>
          <a className="btn" href={DATA.cvUrl} target="_blank" rel="noopener noreferrer">View CV</a>
          <a className="btn" href={DATA.cvUrl} download={DATA.cvName}>Download CV ↓</a>
          {SOCIAL_LINKS.map((s) => (
            <a key={s.n} className="btn" href={s.u} target="_blank" rel="noopener noreferrer">{s.n}</a>
          ))}
        </div>
        <Reveal cls="x">
          <form className="glass" onSubmit={submit} noValidate>
            <div className="two">
              <div>
                <input placeholder="Your name" value={f.name} onChange={set("name")} aria-label="Name" aria-invalid={bad("name")} autoComplete="name" />
                {errors.name && <div className="ferr">{errors.name}</div>}
              </div>
              <div>
                <input type="email" placeholder="Your email" value={f.email} onChange={set("email")} aria-label="Email" aria-invalid={bad("email")} autoComplete="email" />
                {errors.email && <div className="ferr">{errors.email}</div>}
              </div>
            </div>
            <input placeholder="Subject (optional)" value={f.subject} onChange={set("subject")} aria-label="Subject" />
            <div>
              <textarea rows="5" placeholder="Your message" value={f.msg} onChange={set("msg")} aria-label="Message" aria-invalid={bad("msg")}></textarea>
              {errors.msg && <div className="ferr">{errors.msg}</div>}
            </div>
            <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={f.hp} onChange={set("hp")} />
            <button type="submit" className="btn p" style={{ justifyContent: "center" }} disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send Message →"}
            </button>
            <div className={"note " + (status === "ok" ? "ok" : status === "err" ? "err" : "")} role="status" aria-live="polite">{note}</div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
