import { useRef } from "react";

/* 3D tilt on mouse hover only (touch screens stay flat) */
export default function Tilt({ children, cls = "", max = 9, style }) {
  const ref = useRef(null);
  const move = (e) => {
    if (e.pointerType !== "mouse") return;
    const b = ref.current.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${x * max}deg) rotateX(${-y * max}deg)`;
  };
  return (
    <div
      ref={ref}
      className={"tilt " + cls}
      style={style}
      onPointerMove={move}
      onPointerLeave={() => (ref.current.style.transform = "")}
    >
      {children}
    </div>
  );
}
