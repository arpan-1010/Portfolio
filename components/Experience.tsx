"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const journey = [
  {
    period: "2020 — 2024",
    tag: "Education",
    title: "B.Tech CS",
    place: "GITA Autonomous College, Bhubaneswar",
    text: "Studied about core CS papers",
    milestone: "Secured 9.41 CGPA",
  },
  {
    period: "2025 — Now",
    tag: "Education",
    title: "M.Tech CS",
    place: "IIIT Guwahati",
    text: "Advanced coursework with a research focus on deep learning, supervised by Dr. Parashjyoti Borah.",
    milestone: "Pre-thesis on normalization dynamics in CNNs",
  },
  {
    period: "Ongoing",
    tag: "Building",
    title: "Full-stack",
    place: "Personal projects",
    text: "Real-time multiplayer games and e-learning platforms built with React, TypeScript and WebSockets.",
    milestone: "Ludo King and Learn@Ease shipped",
  },
  {
    period: "Ongoing",
    tag: "Building",
    title: "Web3",
    place: "Personal projects",
    text: "On-chain transaction tracking with an AI insights layer",
    milestone: "TidalIQ shipped",
  },
  {
    period: "Ongoing",
    tag: "Building",
    title: "AI/ML",
    place: "Personal projects",
    text: "A trace-to-regression-test flywheel with calibrated judges",
    milestone: "Traceforge building",
  },
];

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const getDist = () => track.current!.scrollWidth - window.innerWidth;

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${getDist()}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })
        .to(track.current, { x: () => -getDist() }, 0)
        .to(".x-ghost", { x: () => -getDist() * 0.35 }, 0);
    },
    { scope: root },
  );

  return (
    <section
      id="experience"
      ref={root}
      className="relative h-svh overflow-hidden bg-[#101a33] text-white"
    >
      <p
        aria-hidden
        className="x-ghost pointer-events-none absolute left-[4vw] top-1/2 -translate-y-1/2 select-none whitespace-nowrap font-display text-[26vw] font-bold uppercase leading-none tracking-tighter text-white/[0.04]"
      >
        Build Learn Ship
      </p>

      <div
        ref={track}
        className="relative z-10 flex h-full w-max items-center gap-6 pb-[10vh] pl-[6vw] pr-[8vw] md:gap-8"
      >
        <div className="w-[84vw] shrink-0 md:w-[44vw]">
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/50">
            Origin &amp; foundations
          </p>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,6.5vw,6rem)] font-bold uppercase leading-[0.9] tracking-tight [text-shadow:0_0_50px_rgba(255,255,255,0.3)]">
            What
            <br />
            I&apos;am doing lately
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
            My journey through education, research and the things I&apos;ve
            built along the way.
          </p>
        </div>

        {journey.map((j) => (
          <article
            key={j.title}
            className="flex h-[64vh] min-h-[26rem] w-[84vw] shrink-0 flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-colors hover:border-white/30 md:w-[40vw] md:p-8"
          >
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-white/50">
              <span>{j.period}</span>
              <span className="rounded-full border border-white/15 px-3 py-1">
                {j.tag}
              </span>
            </div>

            <h3 className="mt-8 min-h-[1.9em] font-display text-[clamp(1.8rem,3.6vw,3.4rem)] font-bold uppercase leading-[0.95] tracking-tight [text-shadow:0_0_40px_rgba(255,255,255,0.25)]">
              {j.title}
            </h3>
            <p className="mt-3 text-sm text-white/50">{j.place}</p>
            <p className="mt-6 mb-6 max-w-md text-sm leading-relaxed text-white/70">
              {j.text}
            </p>

            <div className="mt-auto border-t border-white/10 pt-5">
              <p className="text-[10px] uppercase tracking-[0.25em] text-white/40">
                Milestone
              </p>
              <p className="mt-1 text-sm text-white/90">{j.milestone}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}