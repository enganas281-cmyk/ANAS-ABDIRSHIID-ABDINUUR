import { useEffect, useRef } from "react";

export default function Reveal({ children, cls = "", d = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((x) => {
          if (x.isIntersecting) {
            x.target.classList.add("in");
            io.unobserve(x.target);
          }
        }),
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={"rv " + cls}
      style={{ transitionDelay: d + "ms", height: cls ? undefined : "100%" }}
    >
      {children}
    </div>
  );
}
