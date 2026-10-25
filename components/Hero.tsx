"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";

const GITHUB_URL = "https://github.com/arpan-1010";
const RESUME_URL =
  "https://drive.google.com/file/d/12inuaa57g0wxwh80WtVd8aeMr7Saje9w/view?usp=sharing";

const links = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Research",
  "Contact",
];

const GithubIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const FileIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6M16 13H8M16 17H8" />
  </svg>
);

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      gsap.set(".h-line", { yPercent: 110 });
      gsap.set(".h-fade", { opacity: 0, y: 20 });
      gsap.set(".h-glow", { opacity: 0 });

      const play = () => {
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .to(".h-glow", { opacity: 1, duration: 2.2, ease: "power2.out" }, 0)
          .to(".h-line", { yPercent: 0, duration: 1.2, stagger: 0.12 }, 0)
          .to(
            ".h-fade",
            { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 },
            0.5,
          );
      };

      window.addEventListener("intro:done", play, { once: true });
      return () => window.removeEventListener("intro:done", play);
    },
    { scope: root },
  );

  return (
    <section ref={root} id="home" className="relative h-svh overflow-hidden">
      <div
        aria-hidden
        className="h-glow pointer-events-none absolute inset-0 z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)]"
      >
        <div className="blob blob-a" />
        <div className="blob blob-b" />
        <div className="blob blob-c" />
      </div>

      <header className="h-fade absolute inset-x-0 top-0 z-30 flex items-center justify-between px-5 py-5 md:px-10 md:py-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault();
            window.location.assign("/");
          }}
          aria-label="Restart the site"
          className="font-display text-sm font-semibold tracking-wide transition hover:opacity-60 lg:justify-self-start"
        >
          dev.arpan
        </Link>

        <nav className="hidden gap-1 rounded-full border border-black/10 bg-white/40 p-1 text-[10px] uppercase tracking-[0.18em] backdrop-blur lg:flex">
          {links.map((l, i) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className={`rounded-full px-4 py-2 transition ${
                i === 0 ? "bg-black/10" : "hover:bg-black/5"
              }`}
            >
              {l}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex lg:justify-self-end">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/50 px-4 py-2.5 text-[10px] uppercase tracking-[0.18em] backdrop-blur transition hover:-translate-y-0.5 hover:bg-black hover:text-white"
          >
            <GithubIcon />
            GitHub
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2.5 text-[10px] uppercase tracking-[0.18em] text-white transition hover:-translate-y-0.5 hover:bg-black/80"
          >
            <FileIcon />
            Resume
          </a>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="rounded-full border border-black/15 bg-white/50 px-4 py-2 text-[10px] uppercase tracking-[0.2em] backdrop-blur lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>

        {open && (
          <nav className="absolute right-5 top-16 w-48 rounded-2xl border border-black/10 bg-white/80 p-2 text-xs uppercase tracking-[0.18em] shadow-xl backdrop-blur-md lg:hidden">
            {links.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 transition hover:bg-black/5"
              >
                {l}
              </a>
            ))}

            <div className="my-2 h-px bg-black/10" />

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-xl px-4 py-3 transition hover:bg-black/5"
            >
              <GithubIcon />
              GitHub
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center gap-2 rounded-xl bg-black px-4 py-3 text-white transition hover:bg-black/80"
            >
              <FileIcon />
              Resume
            </a>
          </nav>
        )}
      </header>

      <h1 className="relative z-10 flex h-full flex-col justify-center whitespace-nowrap px-4 text-center font-display text-[clamp(2rem,9vw,9rem)] font-semibold uppercase leading-[0.95] tracking-[-0.01em] [word-spacing:0.12em]">
        <span className="block overflow-hidden py-[0.05em]">
          <span className="h-line block">Welcome to my</span>
        </span>
        <span className="block overflow-hidden py-[0.05em]">
          <span className="h-line block bg-linear-to-b from-neutral-900 to-neutral-900/0 bg-clip-text text-transparent">
            Profile
          </span>
        </span>
      </h1>

      <div className="h-fade absolute bottom-6 left-5 z-20 md:bottom-8 md:left-10">
        <p className="text-[10px] uppercase tracking-[0.2em]">
          The only engineer you need
        </p>
      </div>

      <div className="h-fade absolute bottom-8 right-10 z-20 hidden max-w-60 text-right md:block">
        <p className="text-[10px] uppercase leading-relaxed tracking-[0.15em]">
          I build cool stuffs Around
        </p>
        <ul className="mt-5 space-y-1 text-[10px] uppercase tracking-[0.2em] text-black/60">
          <li>Full-stack</li>
          <li>Web3</li>
          <li>AL/ML</li>
        </ul>
      </div>
    </section>
  );
}