import { useEffect, useRef } from "react";

/* Premium animated background: gradient base, glowing blobs, rings, shapes,
   rising particles, soft dot grid, cursor glow and scroll progress bar. */
const PARTS = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 4 + ((i * 5) % 9),
  dur: 18 + ((i * 7) % 22),
  delay: -((i * 3.3) % 20),
}));

export default function Background() {
  const bar = useRef(null);
  const bg = useRef(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const h = document.documentElement;
      bar.current.style.width = (scrollY / Math.max(1, h.scrollHeight - innerHeight)) * 100 + "%";
      bg.current.style.setProperty("--sy", scrollY); // gentle parallax for the shapes
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onMove = (e) => {
      const s = document.documentElement.style;
      s.setProperty("--mx", e.clientX + "px");
      s.setProperty("--my", e.clientY + "px");
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("pointermove", onMove);
    update();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <div className="bg" ref={bg} aria-hidden="true">
        <div className="bg-grid" />

        <div className="sh" style={{ "--p": 0.05, top: "-14%", right: "-10%" }}><i className="blob b1" /></div>
        <div className="sh" style={{ "--p": 0.08, bottom: "-16%", left: "-12%" }}><i className="blob b2" /></div>
        <div className="sh" style={{ "--p": 0.03, top: "36%", left: "40%" }}><i className="blob b3" /></div>
        <div className="sh" style={{ "--p": 0.07, top: "6%", left: "-8%" }}><i className="blob b4" /></div>
        <div className="sh" style={{ "--p": 0.06, bottom: "4%", right: "6%" }}><i className="blob b5" /></div>

        <div className="sh" style={{ "--p": 0.1, top: "20%", left: "7%" }}><i className="bgring" style={{ "--w": "220px" }} /></div>
        <div className="sh hide-m" style={{ "--p": 0.12, bottom: "16%", right: "13%" }}><i className="bgring r2" style={{ "--w": "150px" }} /></div>
        <div className="sh" style={{ "--p": 0.14, top: "64%", left: "16%" }}><i className="sq" style={{ "--w": "84px" }} /></div>
        <div className="sh hide-m" style={{ "--p": 0.09, top: "13%", right: "28%" }}><i className="sq s2" style={{ "--w": "56px" }} /></div>

        {PARTS.map((p, i) => (
          <i
            key={i}
            className={"pt" + (i % 2 ? " hide-m" : "")}
            style={{ left: p.left + "%", width: p.size, height: p.size, animationDuration: p.dur + "s", animationDelay: p.delay + "s" }}
          />
        ))}
      </div>
      <div className="glow" />
      <div id="bar" ref={bar} />
    </>
  );
}
