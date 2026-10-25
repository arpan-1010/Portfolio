"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const socials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/arpan-mondal03/",
    hover:
      "hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:text-white hover:shadow-[0_12px_30px_-10px_rgba(10,102,194,0.9)]",
    icon: (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/arpanmondal03",
    hover:
      "hover:border-[#1877f2] hover:bg-[#1877f2] hover:text-white hover:shadow-[0_12px_30px_-10px_rgba(24,119,242,0.9)]",
    icon: (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/vision_subscriber03",
    hover:
      "hover:border-transparent hover:bg-[linear-gradient(45deg,#f09433,#dc2743,#bc1888)] hover:text-white hover:shadow-[0_12px_30px_-10px_rgba(220,39,67,0.9)]",
    icon: (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com/Arpan_Mondal03",
    hover:
      "hover:border-white/40 hover:bg-black hover:text-white hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.9)]",
    icon: (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden
      >
        <path d="M4 4l7.5 10L4 20h2l6.3-6.8L17 20h3l-8-10.7L19.5 4h-2l-5.9 6.4L7 4z" />
      </svg>
    ),
  },
];

const marquee = [
  "Available for work",
  "Open to collaborations",
  "Say hello",
  "Let's build something",
];

const POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&*+/<>";

const topics = ["Project", "Research", "Say hi"];

type Status = "idle" | "sending" | "sent" | "error";

const iconProps = {
  width: 16,
  height: 16,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};
const UserIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
);
const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
const ChatIcon = () => (
  <svg {...iconProps}>
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
  </svg>
);

function FloatField({
  name,
  label,
  type = "text",
  multiline = false,
  icon,
  count,
  max,
  onValue,
}: {
  name: string;
  label: string;
  type?: string;
  multiline?: boolean;
  icon: React.ReactNode;
  count?: number;
  max?: number;
  onValue?: (v: string) => void;
}) {
  const base =
    "c-input peer w-full rounded-2xl border border-white/10 bg-white/[0.05] pl-11 pr-4 text-sm text-white outline-none transition duration-300 placeholder:text-transparent hover:border-white/20 focus:border-[#8b7bff]/70 focus:bg-white/[0.08] focus:shadow-[0_0_0_4px_rgba(139,123,255,0.16)]";

  return (
    <div className="relative">
      {multiline ? (
        <textarea
          name={name}
          required
          rows={3}
          maxLength={max}
          placeholder=" "
          onChange={(e) => onValue?.(e.target.value)}
          className={`${base} resize-none pb-6 pt-6`}
        />
      ) : (
        <input
          name={name}
          type={type}
          required
          maxLength={type === "text" ? 100 : 200}
          placeholder=" "
          autoComplete={type === "email" ? "email" : "name"}
          className={`${base} pb-2 pt-6`}
        />
      )}

      <span className="pointer-events-none absolute left-4 top-[1.15rem] text-white/35 transition-colors duration-300 peer-focus:text-[#b9afff]">
        {icon}
      </span>

      <label className="pointer-events-none absolute left-11 top-[1.05rem] origin-left text-sm text-white/45 transition-all duration-200 peer-focus:top-2 peer-focus:text-[10px] peer-focus:uppercase peer-focus:tracking-[0.15em] peer-focus:text-[#b9afff] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.15em]">
        {label}
      </label>

      {multiline && max && (
        <span
          className={`pointer-events-none absolute bottom-2 right-4 font-mono text-[10px] tracking-wider transition-colors ${
            (count ?? 0) > max * 0.9 ? "text-[#ffa3bd]" : "text-white/30"
          }`}
        >
          {count ?? 0}/{max}
        </span>
      )}
    </div>
  );
}

function Letters({ text }: { text: string }) {
  return (
    <span className="inline-block whitespace-nowrap">
      {text.split("").map((ch, i) => (
        <span
          key={i}
          aria-hidden
          className="c-char inline-block bg-linear-to-b from-white via-white to-[#c9c2ff] bg-clip-text text-transparent"
        >
          {ch}
        </span>
      ))}
    </span>
  );
}

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [len, setLen] = useState(0);

  const year = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => 2026,
  );

  useGSAP(
    () => {
      gsap.to(".c-track", {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const chars = gsap.utils.toArray<HTMLElement>(".c-char");
        const finals = chars.map((c) => c.textContent ?? "");
        chars.forEach((c) => {
          c.style.width = `${c.getBoundingClientRect().width}px`;
          c.style.textAlign = "center";
        });
        const scramble = { p: 0 };

        gsap
          .timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: root.current,
              start: "top 60%",
              toggleActions: "play reverse play reverse",
            },
          })

          .fromTo(
            ".c-line-l, .c-line-r",
            { scaleX: 0 },
            { scaleX: 1, duration: 0.9 },
            0,
          )
          .fromTo(
            ".c-label",
            { opacity: 0, y: 8 },
            { opacity: 1, y: 0, duration: 0.6 },
            0.1,
          )

          .fromTo(
            ".c-title",
            { opacity: 0 },
            { opacity: 1, duration: 0.4 },
            0.1,
          )
          .fromTo(
            scramble,
            { p: 0 },
            {
              p: 1,
              duration: 1.6,
              ease: "none",
              onUpdate: () => {
                chars.forEach((c, i) => {
                  const settleAt =
                    0.1 + 0.85 * (i / Math.max(1, chars.length - 1));
                  c.textContent =
                    scramble.p >= settleAt
                      ? finals[i]
                      : POOL[Math.floor(Math.random() * POOL.length)];
                });
              },
            },
            0.1,
          )

          .fromTo(
            ".c-panel",
            { opacity: 0, y: 40, scale: 0.96 },
            { opacity: 1, y: 0, scale: 1, duration: 0.9 },
            0.7,
          )

          .fromTo(
            ".c-sub",
            { opacity: 0, filter: "blur(12px)" },
            {
              opacity: 1,
              filter: "blur(0px)",
              duration: 0.8,
              clearProps: "filter",
            },
            0.9,
          )

          .fromTo(
            ".c-field",
            { opacity: 0, y: 22 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
            1.0,
          )

          .fromTo(
            ".c-social",
            { opacity: 0, y: 40, rotation: -8, scale: 0.7 },
            {
              opacity: 1,
              y: 0,
              rotation: 0,
              scale: 1,
              duration: 1.1,
              stagger: 0.08,
              ease: "elastic.out(1, 0.6)",
            },
            1.3,
          )
          .fromTo(
            ".c-foot",
            { opacity: 0 },
            { opacity: 1, duration: 0.8 },
            1.6,
          );

        gsap.to(".c-aurora", {
          x: "random(-80, 80)",
          y: "random(-50, 50)",
          scale: "random(0.9, 1.25)",
          duration: "random(6, 10)",
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          repeatRefresh: true,
          stagger: 0.8,
        });

        return () => {
          chars.forEach((c, i) => {
            c.textContent = finals[i];
            c.style.width = "";
            c.style.textAlign = "";
          });
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<
      string,
      string
    >;

    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok)
        throw new Error(json.error ?? `Request failed (${res.status})`);

      form.reset();
      setLen(0);
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const toTop = () => {
    const lenis = (
      window as unknown as {
        lenis?: { scrollTo: (y: number, o?: { duration?: number }) => void };
      }
    ).lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="contact"
      ref={root}
      onMouseMove={onMove}
      className="relative -mt-12 flex flex-col overflow-hidden bg-[#11112b] text-white md:-mt-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="c-aurora absolute -left-24 top-10 size-[28rem] rounded-full bg-[#6c5ce7]/35 blur-3xl" />
        <div className="c-aurora absolute -right-24 top-1/3 size-[26rem] rounded-full bg-[#ff6b9d]/25 blur-3xl" />
        <div className="c-aurora absolute bottom-0 left-1/3 size-[24rem] rounded-full bg-[#4cc9f0]/20 blur-3xl" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(500px circle at var(--mx,50%) var(--my,40%), rgba(139,123,255,0.18), transparent 60%)",
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-16 bg-linear-to-b from-[#f3efe7] to-transparent"
      />

      <div className="relative z-10 flex flex-col items-center px-5 pb-8 pt-14 text-center md:px-10 md:pb-8 md:pt-16">
        <p className="mx-auto flex w-full max-w-md items-center justify-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/60">
          <span className="c-line-l h-px flex-1 origin-right bg-white/20" />
          <span className="c-label">Get in touch</span>
          <span className="c-line-r h-px flex-1 origin-left bg-white/20" />
        </p>

        <h2
          aria-label="Let's talk"
          className="c-title mt-3 font-display text-[clamp(2rem,6vw,4.5rem)] font-bold uppercase leading-[0.9] tracking-tight drop-shadow-[0_0_60px_rgba(139,123,255,0.4)]"
        >
          <Letters text="Let's" />
          <span className="inline-block w-[0.3em]" />
          <Letters text="Talk" />
        </h2>

        <div className="c-panel relative mt-5 w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-4 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur-xl md:p-5">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-linear-to-r from-transparent via-[#8b7bff]/80 to-transparent"
          />

          <p className="c-sub flex items-center justify-center gap-2 text-xs text-white/65 md:text-sm">
            <span className="relative grid size-2 place-items-center">
              <span className="absolute size-full animate-ping rounded-full bg-[#4ade80]/60" />
              <span className="relative size-1.5 rounded-full bg-[#4ade80]" />
            </span>
            Have a project or an idea? Say hi, my inbox is open.
          </p>

          <form
            onSubmit={onSubmit}
            className="relative mt-4 space-y-2.5 text-left"
          >
            <fieldset className="c-field flex flex-wrap items-center gap-2">
              <legend className="sr-only">Topic</legend>
              <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                About
              </span>
              {topics.map((t, i) => (
                <label key={t} className="cursor-pointer">
                  <input
                    type="radio"
                    name="topic"
                    value={t}
                    defaultChecked={i === 0}
                    className="peer sr-only"
                  />
                  <span className="block rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs text-white/65 transition duration-300 hover:border-white/30 hover:text-white peer-checked:border-transparent peer-checked:bg-linear-to-r peer-checked:from-[#8b7bff] peer-checked:to-[#ff6b9d] peer-checked:text-white peer-checked:shadow-[0_6px_18px_-8px_rgba(139,123,255,0.9)] peer-focus-visible:ring-2 peer-focus-visible:ring-[#8b7bff]">
                    {t}
                  </span>
                </label>
              ))}
            </fieldset>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="c-field">
                <FloatField name="name" label="Your name" icon={<UserIcon />} />
              </div>
              <div className="c-field">
                <FloatField
                  name="email"
                  type="email"
                  label="Your email"
                  icon={<MailIcon />}
                />
              </div>
            </div>
            <div className="c-field">
              <FloatField
                name="message"
                label="Your message"
                multiline
                icon={<ChatIcon />}
                max={1000}
                count={len}
                onValue={(v) => setLen(v.length)}
              />
            </div>

            <input
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            {(status === "sent" || status === "error") && (
              <p
                role="status"
                className={`rounded-xl px-4 py-2.5 text-xs ${
                  status === "error"
                    ? "bg-[#ff6b9d]/10 text-[#ffa3bd]"
                    : "bg-[#4ade80]/10 text-[#8be9c1]"
                }`}
              >
                {status === "sent"
                  ? "Message sent. I'll get back to you soon."
                  : error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <ul className="flex flex-wrap items-center gap-2">
                {socials.map((s) => (
                  <li key={s.name} className="c-social">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.name}
                      className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3 py-2 text-[12px] text-white/85 transition duration-300 hover:-translate-y-1 ${s.hover}`}
                    >
                      {s.icon}
                      <span className="hidden sm:inline">{s.name}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <button
                type="submit"
                disabled={status === "sending"}
                className="c-field group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-[#8b7bff] to-[#ff6b9d] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-white shadow-[0_10px_30px_-12px_rgba(139,123,255,0.9)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-10px_rgba(255,107,157,0.8)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative">
                  {status === "sending"
                    ? "Sending…"
                    : status === "sent"
                      ? "Sent"
                      : "Send message"}
                </span>

                {status === "sending" ? (
                  <span className="relative size-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                ) : status === "sent" ? (
                  <svg
                    className="relative"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                ) : (
                  <svg
                    className="relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="relative z-10 overflow-hidden border-y border-white/10 py-3">
        <div className="c-track flex w-max whitespace-nowrap font-display text-base font-medium uppercase tracking-wide text-white/35 md:text-lg">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex gap-10 pr-10"
              aria-hidden={dup === 1}
            >
              {marquee.map((m) => (
                <span key={`${dup}-${m}`} className="flex items-center gap-10">
                  {m}
                  <span className="size-1.5 rounded-full bg-[#8b7bff]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <footer className="c-foot relative z-10 flex flex-wrap items-center justify-between gap-4 px-5 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45 md:px-10">
        <span>© {year} Arpan Mondal</span>
        <button onClick={toTop} className="transition hover:text-white">
          Back to top ↑
        </button>
      </footer>
    </section>
  );
}