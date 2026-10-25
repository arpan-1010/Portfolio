"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const facts = [
  {
    title: "Full Stack Engineer",
    text: "React, TypeScript, Next.js and real-time backends.",
  },
  {
    title: "Web3 Engineer",
    text: "On-chain apps and data, like tracking large blockchain transactions.",
  },
  {
    title: "AI Engineer",
    text: "RAG apps, LLM tooling and deep-learning research on CNNs.",
  },
];

const chips = [
  "TypeScript",
  "Rust",
  "React",
  "Next.js",
  "Python",
  "WebSockets",
  "LlamaIndex",
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(root.current!);

      mm.add(
        { isDesktop: "(min-width: 768px)", isMobile: "(max-width: 767px)" },
        (ctx) => {
          const isMobile = !!ctx.conditions?.isMobile;
          const y = isMobile ? "30%" : "32%";
          const x = isMobile ? "10%" : "36%";

          gsap
            .timeline({
              scrollTrigger: {
                trigger: root.current,
                start: "top top",
                end: "+=160%",
                scrub: 1,
                pin: true,
                anticipatePin: 1,
              },
            })
            .fromTo(
              ".a-card",
              { clipPath: `inset(${y} ${x} ${y} ${x} round 28px)` },
              {
                clipPath: "inset(0% 0% 0% 0% round 0px)",
                ease: "power2.inOut",
                duration: 1,
              },
              0,
            )
            .fromTo(
              ".a-frame",
              { top: y, bottom: y, left: x, right: x, borderRadius: 28 },
              {
                top: "0%",
                bottom: "0%",
                left: "0%",
                right: "0%",
                borderRadius: 0,
                ease: "power2.inOut",
                duration: 1,
              },
              0,
            )
            .to(".a-frame", { opacity: 0, duration: 0.4 }, 0.6)
            .to(".a-shade", { opacity: 1, duration: 0.8 }, 0.2)
            .to(
              ".a-title",
              { opacity: 0, y: -80, scale: 0.9, duration: 0.5 },
              0,
            )
            .to(".a-meta", { opacity: 0, duration: 0.3 }, 0)
            .fromTo(
              ".a-item",
              { opacity: 0, y: 40 },
              { opacity: 1, y: 0, stagger: 0.08, duration: 0.5 },
              0.7,
            )
            .to(".a-bg", { scale: 1.12, duration: 1.6, ease: "none" }, 0);
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="about"
      ref={root}
      className="relative h-svh overflow-hidden bg-[#0a2a2d] text-white"
    >
      <div
        aria-hidden
        className="a-bg absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/about-bg.png)" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[#1b8f86] mix-blend-color"
      />
      <div aria-hidden className="absolute inset-0 bg-[#0a2a2d]/45" />

      <div
        className="a-card absolute inset-0 z-10 grid place-items-center backdrop-blur-xl backdrop-saturate-150"
        style={{
          background:
            "linear-gradient(145deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 40%, rgba(0,0,0,0.35) 100%)",
        }}
      >
        <div
          aria-hidden
          className="a-shade absolute inset-0 bg-linear-to-r from-[#0a2a2d] via-[#0a2a2d]/85 to-[#0a2a2d]/55 opacity-0"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 top-1/4 size-[32rem] rounded-full bg-white/[0.06] blur-3xl"
        />

        <div className="a-content relative mx-auto grid w-full max-w-6xl items-center gap-6 px-5 md:grid-cols-[1.1fr_1fr] md:gap-12 md:px-10">
          <div>
            <p className="a-item flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-white/50">
              <span className="h-px w-8 bg-white/40" />
              About me
            </p>

            <h2 className="a-item mt-3 font-display text-[clamp(2rem,4.6vw,4.4rem)] font-semibold leading-[0.95] tracking-tight md:mt-5">
              Hi, I&apos;m{" "}
              <span className="bg-linear-to-r from-white to-white/45 bg-clip-text text-transparent">
                Arpan Mondal.
              </span>
            </h2>

            <p className="a-item mt-4 max-w-md text-sm leading-relaxed text-white/70 md:mt-6 md:text-[15px]">
              M.Tech CSE student at IIIT Guwahati. I work as a full stack, Web3
              and AI engineer, building real products and researching deep
              learning along the way.
            </p>

            <ul className="a-item mt-6 hidden flex-wrap gap-2 sm:flex">
              {chips.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] text-white/70"
                >
                  {t}
                </li>
              ))}
            </ul>

            <div className="a-item mt-5 flex flex-wrap gap-3 md:mt-8">
              <a
                href="#projects"
                className="rounded-full bg-white px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-black transition hover:bg-white/85 md:px-6 md:py-3 md:text-xs"
              >
                View projects
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/25 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-white transition hover:bg-white/10 md:px-6 md:py-3 md:text-xs"
              >
                Get in touch
              </a>
            </div>
          </div>

          <ul className="space-y-2 md:space-y-3">
            {facts.map((f, i) => (
              <li
                key={f.title}
                className="a-item group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.08] md:gap-5 md:p-5"
              >
                <span className="pt-0.5 font-display text-sm text-white/35 md:pt-1">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-base font-medium md:text-xl">
                    {f.title}
                  </h3>
                  <p className="mt-1 hidden text-sm text-white/60 sm:block">
                    {f.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        aria-hidden
        className="a-frame pointer-events-none absolute z-[15] border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_40px_100px_-20px_rgba(0,0,0,0.9)]"
        style={{
          top: "32%",
          bottom: "32%",
          left: "36%",
          right: "36%",
          borderRadius: 28,
        }}
      />

      <p className="a-meta pointer-events-none absolute left-1/2 top-[14%] z-20 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-[0.35em] text-white/60">
        01 — Who I am
      </p>

      <h2 className="a-title pointer-events-none absolute inset-0 z-20 grid place-items-center text-center font-display text-[clamp(2rem,4.5vw,4rem)] font-semibold uppercase leading-[0.92] tracking-tight">
        <span className="bg-linear-to-b from-white via-white to-white/40 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,255,255,0.25)]">
          About
          <br />
          me
        </span>
      </h2>

      <div className="a-meta pointer-events-none absolute bottom-[11%] left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3">
        <span className="text-[10px] uppercase tracking-[0.35em] text-white/60">
          Scroll
        </span>
        <span className="h-8 w-px animate-pulse bg-linear-to-b from-white/70 to-transparent" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[16vh] bg-[linear-gradient(to_bottom,transparent_0%,rgba(16,26,51,0.35)_40%,rgba(16,26,51,0.8)_75%,#101a33_100%)]"
      />
    </section>
  );
}