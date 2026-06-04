"use client";
import { useRef, type CSSProperties, type ReactNode } from "react";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  scale?: number;
}

export function TiltCard({ children, className = "", maxTilt = 6, scale = 1.02 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    const rX = (y - 0.5) * -maxTilt * 2;
    const rY = (x - 0.5) * maxTilt * 2;
    el.style.transform = `perspective(900px) rotateX(${rX}deg) rotateY(${rY}deg) scale(${scale})`;
    const shine = el.querySelector<HTMLElement>("[data-shine]");
    if (shine) {
      shine.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(0,214,255,0.1) 0%, transparent 65%)`;
      shine.style.opacity = "1";
    }
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = `perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)`;
    const shine = el.querySelector<HTMLElement>("[data-shine]");
    if (shine) shine.style.opacity = "0";
  }

  const style: CSSProperties = {
    transformStyle: "preserve-3d",
    willChange: "transform",
    transition: "transform 0.38s cubic-bezier(0.23, 1, 0.32, 1)",
  };

  return (
    <div
      ref={ref}
      className={`relative ${className}`}
      style={style}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div
        data-shine
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
        style={{ zIndex: 10 }}
      />
      {children}
    </div>
  );
}
