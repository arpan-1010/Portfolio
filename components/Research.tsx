"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SUPERVISOR = "Dr. Parashjyoti Borah";

const accents = ["15,107,99", "194,87,26", "217,119,6"];

type Item = {
  stage: string;
  status: "Completed" | "Ongoing";
  title: string;
  summary: string;
  bullets: string[];
  tags?: string[];
  midsem?: string;
  endsem?: string;
};

const research: Item[] = [
  {
    stage: "Seminar",
    status: "Completed",
    title: "Extreme Learning Machine with and without BackProp",
    summary:
      "ELM-BP lifted test accuracy on Iris classification from 80.0% to 96.67% over a standard ELM.",
    tags: ["Iris Classification", "Deep Learning"],
    bullets: [
      "Presented a seminar on Extreme Learning Machine with Backpropagation (ELM-BP), explaining how iterative weight optimization improves the predictive performance of standard ELM while balancing training speed and accuracy.",
      "Implemented and evaluated ELM-BP for Iris dataset classification using NumPy, Pandas, and Matplotlib, with a sigmoid activation function and an 80:20 train-test split.",
      "Conducted a comparative analysis between standard ELM and ELM-BP, demonstrating an improvement in test accuracy from 80.0% to 96.67% through backpropagation-based parameter refinement.",
      "Explained the mathematical foundations, working mechanism, applications, advantages, and limitations of ELM-BP, including gradient-based optimization, convergence, and real-world use cases in classification, regression, and medical diagnosis.",
    ],
    midsem:
      "https://docs.google.com/presentation/d/1QDJwqliK130wDond-wVC_NXP7KpOEWkc/edit?usp=sharing&ouid=103164680068459629447&rtpof=true&sd=true",
    endsem:
      "https://docs.google.com/presentation/d/1RNgWH_zSBzxaFzQMbdsTFcQMNFR0zFyq/edit?usp=sharing&ouid=103164680068459629447&rtpof=true&sd=true",
  },
  {
    stage: "Pre-thesis",
    status: "Completed",
    title: "Normalization dynamics in CNNs",
    summary:
      "Comparing normalization strategies in convolutional networks on CIFAR-10.",
    tags: ["CNN", "CIFAR-10", "Normalization"],
    bullets: [
      "Conducted a comparative study of Batch Normalization, Layer Normalization, Group Normalization, and No Normalization on a CNN trained with the CIFAR-10 dataset, evaluating convergence speed, accuracy, and training stability.",
      "Developed a hook-based instrumentation framework in PyTorch using forward and backward hooks to capture layer-wise activation statistics and gradient norms, enabling in-depth analysis of internal training dynamics.",
      "Analyzed gradient flow, activation drift, and heatmaps to investigate vanishing/exploding gradients and compare normalization techniques, revealing Batch Normalization as the most stable and best-performing approach.",
      "Optimized CNN hyperparameters and evaluated training behavior through loss, accuracy, convergence, and activation stability analyses, providing interpretable insights beyond conventional performance metrics.",
    ],
    midsem:
      "https://docs.google.com/presentation/d/1cMed_JEZoahPCnmsvEh3h94As58aiLY8/edit?usp=sharing&ouid=103164680068459629447&rtpof=true&sd=true",
    endsem:
      "https://docs.google.com/presentation/d/1YsLBzyeFTZPMDaOy46xRH4pg4h5bGAhV/edit?usp=sharing&ouid=103164680068459629447&rtpof=true&sd=true",
  },
  {
    stage: "Thesis",
    status: "Completed",
    title: "Transformer Architectures & Efficient Attention Mechanisms",
    summary: "Training the Linformer model fro scratch using actual paper's data and comparing our result against the published numbers",
    tags: ["Transformer", "BookCorpus", "Pytorch"],
    bullets: [
      "Conducted an in-depth study of four foundational Transformer papers—Attention Is All You Need, Reformer, Linformer, and Performers—to understand the evolution of scalable self-attention mechanisms for large-scale sequence modeling.",
      "Analyzed and compared efficient attention techniques including LSH Attention (Reformer), Low-Rank Projection (Linformer), and FAVOR+ Kernel Attention (Performers), evaluating their computational complexity, memory efficiency, and scalability against standard self-attention.",
      "Developed a strong understanding of Transformer internals, including multi-head self-attention, positional encoding, feed-forward networks, residual connections, layer normalization, and the mathematical foundations behind linear and sparse attention.",
      "Implemented and experimented with Transformer variants in PyTorch, reproducing core components and gaining hands-on experience with efficient attention architectures for modern NLP and deep learning applications.",
    ],
    midsem:
      "https://docs.google.com/presentation/d/16NpBB4WNhC79iwGtFZ7R1MEnZK5mO192/edit?usp=sharing&ouid=103164680068459629447&rtpof=true&sd=true",
    endsem: 
      "https://docs.google.com/presentation/d/1XzGMG0vHZxNnnCIuVXVdAXlWeJxaVMEa/edit?usp=sharing&ouid=103164680068459629447&rtpof=true&sd=true",
  },
];

const SlidesIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <rect x="3" y="3" width="18" height="12" rx="1.5" />
    <path d="M12 15v4M8 21l4-2 4 2" />
  </svg>
);
const ExternalIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);

const chip =
  "rounded-full border border-[#e2b48f] bg-[#f6e3d2] px-3.5 py-1 text-[12px] font-medium text-[#b8561b]";

function SlideButton({ label, href }: { label: string; href?: string }) {
  const base =
    "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition";

  if (!href) {
    return (
      <span
        aria-disabled
        title="Link coming soon"
        className={`${base} cursor-not-allowed bg-[#0f6b63]/35 text-white/90`}
      >
        <SlidesIcon />
        {label}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-[#0f6b63] text-white hover:bg-[#0b524c]`}
    >
      <SlidesIcon />
      {label}
      <ExternalIcon />
    </a>
  );
}

export default function Research() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const current = research.findIndex((r) => r.status === "Ongoing");
  const done = research.filter((r) => r.status === "Completed").length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 768px)",
          mobile: "(max-width: 767px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const c = ctx.conditions as {
            desktop: boolean;
            mobile: boolean;
            motion: boolean;
          };
          if (!c.motion) return;

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: root.current,
              start: "top 65%",
              toggleActions: "play reverse play reverse",
            },
          });

          tl.fromTo(
            ".r-line-l, .r-line-r",
            { scaleX: 0 },
            { scaleX: 1, duration: 0.9 },
            0,
          )
            .fromTo(
              ".r-label",
              { opacity: 0, y: 8 },
              { opacity: 1, y: 0, duration: 0.6 },
              0.1,
            )
            .fromTo(
              ".r-char",
              { yPercent: 115 },
              { yPercent: 0, duration: 0.9, stagger: 0.05, ease: "power4.out" },
              0.15,
            )
            .fromTo(
              ".r-fill",
              { scaleX: 0 },
              { scaleX: 1, duration: 1.2, ease: "power2.inOut" },
              0.5,
            )
            .fromTo(
              ".r-node",
              { opacity: 0, scale: 0.5 },
              {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                stagger: 0.25,
                ease: "back.out(2)",
              },
              0.6,
            );

          const cardFrom = {
            opacity: 0,
            y: 90,
            rotationX: 14,
            scale: 0.94,
            transformPerspective: 900,
            transformOrigin: "50% 100%",
          };
          const cardTo = {
            opacity: 1,
            y: 0,
            rotationX: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
          };

          if (c.desktop) {
            tl.fromTo(
              ".r-card",
              cardFrom,
              { ...cardTo, stagger: 0.15 },
              0.5,
            ).fromTo(
              ".r-in",
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.5, stagger: 0.04 },
              1.0,
            );
          } else {
            gsap.utils.toArray<HTMLElement>(".r-card").forEach((card) => {
              gsap.fromTo(card, cardFrom, {
                ...cardTo,
                scrollTrigger: {
                  trigger: card,
                  start: "top 88%",
                  toggleActions: "play reverse play reverse",
                },
              });
            });
          }

          gsap.fromTo(
            ".r-ghost",
            { yPercent: 25 },
            {
              yPercent: -25,
              ease: "none",
              scrollTrigger: {
                trigger: root.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            },
          );

          gsap.to(".r-glow", {
            x: 18,
            y: -14,
            duration: 4,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            stagger: { each: 0.6 },
          });
        },
      );

      return () => mm.revert();
    },
    { scope: root },
  );
  useEffect(() => {
    if (open === null) return;
    const lenis = (
      window as unknown as { lenis?: { stop: () => void; start: () => void } }
    ).lenis;
    lenis?.stop();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const item = open !== null ? research[open] : null;

  return (
    <section
      id="research"
      ref={root}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#f3efe7] px-5 py-16 text-[#1f1d1a] md:px-10 md:py-20"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(rgba(60,40,20,0.12)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-[#f0c9a6]/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-24 bg-linear-to-b from-bg to-transparent"
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <div>
          <div className="text-center">
            <p className="mx-auto flex max-w-md items-center justify-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-[#b8561b]">
              <span className="r-line-l h-px flex-1 origin-right bg-[#d9cfbd]" />
              <span className="r-label">Research works</span>
              <span className="r-line-r h-px flex-1 origin-left bg-[#d9cfbd]" />
            </p>

            <h2
              aria-label="Research"
              className="mt-3 font-display text-[clamp(2rem,5vw,4.5rem)] font-bold uppercase leading-[0.9] tracking-tight"
            >
              {"Research".split("").map((ch, i) => (
                <span
                  key={i}
                  aria-hidden
                  className="inline-block overflow-hidden align-bottom"
                >
                  <span className="r-char inline-block">{ch}</span>
                </span>
              ))}
            </h2>
          </div>
          <div className="relative mt-8 hidden md:block">
            <div className="absolute inset-x-[16.667%] top-1/2 h-px -translate-y-1/2 bg-[#d9cfbd]">
              <div
                className="r-fill h-full origin-left bg-linear-to-r from-[#0f6b63] to-[#d97706]"
                style={{
                  width: `${Math.min(100, (done / (research.length - 1)) * 100)}%`,
                }}
              />
            </div>

            <div className="relative grid grid-cols-3 gap-5">
              {research.map((r, i) => (
                <div key={r.stage} className="flex justify-center">
                  <span className="r-node flex items-center gap-3 rounded-full border border-[#d9cfbd] bg-[#f6f2ea] px-4 py-2">
                    <span className="relative grid size-[15px] place-items-center">
                      {i === current && (
                        <span className="absolute size-full animate-ping rounded-full bg-[#d97706]/50" />
                      )}
                      <span
                        className={`relative size-[11px] rounded-full ${
                          r.status === "Completed"
                            ? "bg-[#0f6b63]"
                            : "bg-[#d97706]"
                        }`}
                      />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#8a8377]">
                      {r.stage}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:mt-6 md:grid-cols-3">
          {research.map((r, i) => (
            <article
              key={r.stage}
              role="button"
              tabIndex={0}
              onClick={() => setOpen(i)}
              onKeyDown={(e) => e.key === "Enter" && setOpen(i)}
              onMouseMove={onMove}
              className="r-card group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-[#e3dccd] bg-[#faf7f1] p-7 shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_10px_30px_-15px_rgba(80,50,20,0.25)] transition-[border-color,box-shadow,translate] duration-300 hover:-translate-y-1 hover:border-[#d2c3a9] hover:shadow-[0_20px_40px_-18px_rgba(80,50,20,0.35)] md:p-8"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(194,87,26,0.09), transparent 45%)",
                }}
              />

              <div
                aria-hidden
                className="r-glow pointer-events-none absolute -right-16 -top-16 size-48 rounded-full opacity-20 blur-3xl transition-opacity duration-300 group-hover:opacity-40"
                style={{ background: `rgb(${accents[i % 3]})` }}
              />

              <span
                aria-hidden
                className="r-ghost pointer-events-none absolute -bottom-8 right-3 select-none font-display text-[9rem] font-bold leading-none text-black/[0.04]"
              >
                0{i + 1}
              </span>

              <div className="relative flex flex-1 flex-col">
                <div className="r-in flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#b8561b]">
                    0{i + 1} · {r.stage}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] ${
                      r.status === "Completed"
                        ? "bg-[#d3e9e5] text-[#0f6b63]"
                        : "bg-[#fbe7c2] text-[#a35a05]"
                    }`}
                  >
                    {r.status}
                  </span>
                </div>

                <h3 className="r-in mt-7 font-display text-2xl font-semibold leading-tight md:text-[1.6rem]">
                  {r.title}
                </h3>
                <p className="r-in mt-3 text-sm leading-relaxed text-[#6b665d]">
                  {r.summary}
                </p>

                {r.tags && (
                  <ul className="r-in mt-5 flex flex-wrap gap-2">
                    {r.tags.map((t) => (
                      <li key={t} className={chip}>
                        {t}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-7">
                  <div className="r-in border-t border-[#e3dccd] pt-4">
                    <span className="font-display text-sm font-medium text-[#b8561b] underline decoration-[#b8561b]/30 underline-offset-4 transition group-hover:decoration-[#b8561b]">
                      Click for details
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {item && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#2a2118]/55 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setOpen(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88svh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#e3dccd] bg-[#f3efe7] shadow-2xl"
          >
            <div className="flex shrink-0 items-start justify-between gap-4 px-6 pb-3 pt-6 md:px-10 md:pt-8">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[12px] uppercase tracking-[0.15em] text-[#b8561b]">
                    {item.stage}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-[0.12em] ${
                      item.status === "Completed"
                        ? "bg-[#d3e9e5] text-[#0f6b63]"
                        : "bg-[#fbe7c2] text-[#a35a05]"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-tight md:text-[1.9rem]">
                  {item.title}
                </h3>
              </div>
              <button
                onClick={() => setOpen(null)}
                aria-label="Close"
                className="grid size-9 shrink-0 place-items-center rounded-full text-lg text-[#6b665d] transition hover:bg-black/5 hover:text-black"
              >
                ✕
              </button>
            </div>

            <div
              data-lenis-prevent
              className="flex-1 overflow-y-auto overscroll-contain px-6 pb-8 pt-2 md:px-10"
            >
              {item.tags && (
                <ul className="flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <li key={t} className={chip}>
                      {t}
                    </li>
                  ))}
                </ul>
              )}

              <ul className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#6b665d] md:text-base">
                {item.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-[#6b665d]" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-7 rounded-2xl border border-[#e0c7ab] bg-[#efe6da] px-5 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#b8561b]">
                  Supervisor
                </p>
                <p className="mt-1 font-semibold text-[#1f1d1a]">
                  {SUPERVISOR}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <SlideButton label="Midsem slides" href={item.midsem} />
                <SlideButton label="Endsem slides" href={item.endsem} />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}