"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function blobPath(cx = 200, cy = 200, r = 150) {
  const N = 240;
  let d = "";
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2;
    const rad = r + 10 * Math.sin(5 * t) + 5 * Math.sin(3 * t + 1.3);
    const x = (cx + rad * Math.cos(t)).toFixed(2);
    const y = (cy + rad * Math.sin(t)).toFixed(2);
    d += `${i === 0 ? "M" : "L"}${x} ${y} `;
  }
  return d + "Z";
}
const D = blobPath();

export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(() => {
    const p = path.current!;
    const d = dot.current!;
    const len = p.getTotalLength();
    const progress = { v: 0 };

    document.documentElement.style.overflow = "hidden";

    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });

    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.style.overflow = "";
        setGone(true);
      },
    });

    tl.fromTo(
      ".l-text",
      { opacity: 0, letterSpacing: "0.2em" },
      {
        opacity: 1,
        letterSpacing: "0.45em",
        duration: 1.4,
        ease: "power2.out",
      },
      0,
    )

      .to(
        progress,
        {
          v: 1,
          duration: 2.4,
          ease: "power2.inOut",
          onUpdate: () => {
            p.style.strokeDashoffset = String(len * (1 - progress.v));
            const pt = p.getPointAtLength(len * progress.v);
            d.setAttribute("cx", String(pt.x));
            d.setAttribute("cy", String(pt.y));
          },
        },
        0,
      )

      .to(root.current, {
        opacity: 0,
        scale: 1.08,
        duration: 0.8,
        ease: "power2.in",
        delay: 0.3,
        onStart: () => window.dispatchEvent(new Event("intro:done")),
      });
  }, []);

  if (gone) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] grid place-items-center bg-[#050507] text-white"
    >
      <div className="relative grid place-items-center">
        <svg
          viewBox="0 0 400 400"
          className="w-[min(80vw,420px)]"
          style={{
            filter:
              "drop-shadow(0 0 6px #fff) drop-shadow(0 0 18px rgba(255,255,255,.55))",
          }}
        >
          <path
            ref={path}
            d={D}
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            suppressHydrationWarning
          />
          <circle ref={dot} cx="350" cy="200" r="5" fill="#fff" />
        </svg>
        <span className="l-text absolute font-display text-3xl font-semibold uppercase">
          Hello
        </span>
      </div>
    </div>
  );
}