"use client";
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Ludo King",
    sub: "Multiplayer board game · Bun, WebSockets",
    image: "/projects/ludo-king.png",
    href: "https://ludo-king-gilt.vercel.app",
    github: "https://github.com/arpan-1010/Ludo-King",
  },
  {
    title: "Learn@Ease",
    sub: "E-learning platform · React, TypeScript, Tailwind",
    image: "/projects/learn-at-ease.png",
    href: "https://learnatease.vercel.app",
    github: "https://github.com/arpan-1010/Course-selling-app",
  },
  {
    title: "Tidal IQ",
    sub: "On-chain transaction tracker with AI insights · Rust, PgSql",
    image: "/projects/tidal-iq.png",
    href: "https://tidal-iq.vercel.app",
    github: "https://github.com/arpan-1010/tidal-iq",
  },
];

type Project = (typeof projects)[number];
type T = typeof import("three");
type LenisLike = {
  scrollTo: (y: number, o?: { immediate?: boolean; duration?: number }) => void;
};

const R = 5;
const CARD_W = 3.8;
const MAX_H = 2.2;
const GAP = 0.12;
const ARC = CARD_W / R;
const STEP = ARC + GAP;

let liteCache: boolean | null = null;

function shouldUseLite() {
  if (liteCache !== null) return liteCache;

  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
    deviceMemory?: number;
  };
  const slowNet =
    !!nav.connection?.saveData ||
    ["slow-2g", "2g", "3g"].includes(nav.connection?.effectiveType ?? "");
  const weak =
    (nav.deviceMemory ?? 8) <= 2 || (nav.hardwareConcurrency ?? 8) <= 2;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const probe = document.createElement("canvas");
  const noWebGL = !(probe.getContext("webgl2") || probe.getContext("webgl"));

  liteCache = slowNet || weak || reduced || noWebGL;
  return liteCache;
}

function arcGeometry(THREE: T, h: number, seg: number) {
  const pos: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];

  for (let i = 0; i <= seg; i++) {
    const u = i / seg;
    const a = (u - 0.5) * ARC;
    const x = Math.sin(a) * R;
    const z = -Math.cos(a) * R;
    pos.push(x, h / 2, z, x, -h / 2, z);
    uv.push(u, 1, u, 0);
  }
  for (let i = 0; i < seg; i++) {
    const a = i * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

function placeholder(THREE: T, p: Project, i: number) {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 400;
  const ctx = c.getContext("2d")!;
  const hues = [210, 160, 30, 270];
  const g = ctx.createLinearGradient(0, 0, 640, 400);
  g.addColorStop(0, `hsl(${hues[i % 4]} 45% 18%)`);
  g.addColorStop(1, "#0a0a0c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 640, 400);
  ctx.textAlign = "center";
  ctx.fillStyle = "#fff";
  ctx.font = "700 56px Outfit, Arial, sans-serif";
  ctx.fillText(p.title.toUpperCase(), 320, 205);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function cover(tex: import("three").Texture, cardAspect: number) {
  const img = tex.image as { width: number; height: number };
  const ia = img.width / img.height;
  if (ia > cardAspect * 1.001) {
    tex.repeat.set(cardAspect / ia, 1);
    tex.offset.set((1 - cardAspect / ia) / 2, 0);
  } else if (ia < cardAspect / 1.001) {
    tex.repeat.set(1, ia / cardAspect);
    tex.offset.set(0, (1 - ia / cardAspect) / 2);
  }
}

export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const mount = useRef<HTMLDivElement>(null);
  const api = useRef<{ go: (d: number) => void }>({ go: () => {} });
  const [active, setActive] = useState(0);
  const lite = useSyncExternalStore(
    () => () => {},
    shouldUseLite,
    () => false,
  );
  const [ready, setReady] = useState(false);

  const firstRun = useRef(true);
  useLayoutEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (lite) requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [lite]);

  useLayoutEffect(() => {
    const el = mount.current;
    const rootEl = root.current;
    if (!el || !rootEl) return;

    const n = projects.length;
    const last = Math.max(1, n - 1);
    const clamp = (v: number) => Math.max(0, Math.min(n - 1, v));

    if (shouldUseLite()) return;

    let target = 0;
    let current = -1.2;
    let dragging = false;
    let visible = false;
    let shown = -1;

    const st = ScrollTrigger.create({
      trigger: rootEl,
      start: "top top",
      end: `+=${(n - 1) * 80}%`,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      snap: {
        snapTo: 1 / last,
        duration: { min: 0.2, max: 0.6 },
        delay: 0.08,
        ease: "power1.inOut",
      },
      onUpdate: (self) => {
        target = self.progress * (n - 1);
      },
    });

    let resizeTimer = 0;
    const onWinResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    };
    window.addEventListener("resize", onWinResize);

    const scrollToY = (y: number, immediate = false) => {
      const lenis = (window as unknown as { lenis?: LenisLike }).lenis;
      if (lenis) lenis.scrollTo(y, { immediate, duration: 0.8 });
      else window.scrollTo({ top: y });
    };
    const yForIndex = (i: number) =>
      st.start + (i / last) * (st.end - st.start);

    api.current.go = (d) => {
      scrollToY(yForIndex(clamp(Math.round(target) + d)));
    };

    let disposed = false;
    let cleanupScene = () => {};

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      const mobile = window.innerWidth < 768;
      const seg = mobile ? 24 : 40;

      const renderer = new THREE.WebGLRenderer({
        antialias: !mobile,
        alpha: true,
      });
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, mobile ? 1.5 : 2),
      );
      const dom = renderer.domElement;
      dom.style.display = "block";
      dom.style.touchAction = "pan-y";
      el.style.cursor = "grab";
      el.appendChild(dom);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 50);
      const group = new THREE.Group();
      scene.add(group);

      const timers: number[] = [];
      const meshes = projects.map((p, i) => {
        const mat = new THREE.MeshBasicMaterial({
          map: placeholder(THREE, p, i),
          side: THREE.DoubleSide,
          toneMapped: false,
        });
        const mesh = new THREE.Mesh(arcGeometry(THREE, CARD_W / 1.7, seg), mat);
        mesh.rotation.y = -i * STEP;
        group.add(mesh);

        const load = () => {
          if (disposed) return;
          new THREE.TextureLoader().load(
            p.image,
            (tex) => {
              if (disposed) {
                tex.dispose();
                return;
              }
              tex.colorSpace = THREE.SRGBColorSpace;
              const img = tex.image as { width: number; height: number };
              const h = Math.min((CARD_W * img.height) / img.width, MAX_H);
              cover(tex, CARD_W / h);
              mesh.geometry.dispose();
              mesh.geometry = arcGeometry(THREE, h, seg);
              mat.map?.dispose();
              mat.map = tex;
              mat.needsUpdate = true;
            },
            undefined,
            () => {},
          );
        };
        if (i === 0) load();
        else timers.push(window.setTimeout(load, i * 250));
        return mesh;
      });

      const resize = () => {
        const r = el.getBoundingClientRect();
        const w = Math.round(r.width);
        const h = Math.round(r.height);
        if (!w || !h) return;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        const hfov = (60 * Math.PI) / 180;
        const fov =
          (2 * Math.atan(Math.tan(hfov / 2) / camera.aspect) * 180) / Math.PI;
        camera.fov = Math.min(85, Math.max(34, fov));
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(el);
      resize();

      let startX = 0;
      let startY = 0;
      const onDown = (e: PointerEvent) => {
        dragging = true;
        startX = e.clientX;
        startY = window.scrollY;
        dom.setPointerCapture(e.pointerId);
        el.style.cursor = "grabbing";
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        const cards = -(e.clientX - startX) / (el.clientWidth * 0.3);
        const stepPx = (st.end - st.start) / last;
        const y = Math.max(st.start, Math.min(st.end, startY + cards * stepPx));
        scrollToY(y, true);
      };
      const onUp = () => {
        if (!dragging) return;
        dragging = false;
        el.style.cursor = "grab";
        scrollToY(yForIndex(clamp(Math.round(target))));
      };
      dom.addEventListener("pointerdown", onDown);
      dom.addEventListener("pointermove", onMove);
      dom.addEventListener("pointerup", onUp);
      dom.addEventListener("pointercancel", onUp);

      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
      });
      io.observe(rootEl);

      let raf = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;

        current += (target - current) * 0.09;
        group.rotation.y = current * STEP;

        meshes.forEach((m, i) => {
          const d = Math.min(Math.abs(i - current), 1);
          m.scale.setScalar(1 - 0.1 * d);
          (m.material as import("three").MeshBasicMaterial).color.setScalar(
            1 - 0.4 * d,
          );
        });

        const idx = clamp(Math.round(current));
        if (idx !== shown) {
          shown = idx;
          setActive(idx);
        }
        renderer.render(scene, camera);
      };
      tick();
      setReady(true);
      requestAnimationFrame(() => ScrollTrigger.refresh());

      cleanupScene = () => {
        cancelAnimationFrame(raf);
        timers.forEach((t) => clearTimeout(t));
        ro.disconnect();
        io.disconnect();
        dom.removeEventListener("pointerdown", onDown);
        dom.removeEventListener("pointermove", onMove);
        dom.removeEventListener("pointerup", onUp);
        dom.removeEventListener("pointercancel", onUp);
        meshes.forEach((m) => {
          const mat = m.material as import("three").MeshBasicMaterial;
          m.geometry.dispose();
          mat.map?.dispose();
          mat.dispose();
        });
        renderer.dispose();
        if (el.contains(dom)) el.removeChild(dom);
      };
    })();

    return () => {
      disposed = true;
      window.removeEventListener("resize", onWinResize);
      clearTimeout(resizeTimer);
      cleanupScene();
      st.kill();
    };
  }, []);

  const p = projects[active];
  const n = projects.length;

  if (lite) {
    return (
      <section
        id="projects"
        ref={root}
        className="relative h-svh w-full overflow-hidden bg-bg"
      >
        <div className="px-5 text-center">
          <p className="mx-auto flex max-w-md items-center justify-center gap-4 text-[10px] uppercase tracking-[0.3em] text-black/50">
            <span className="h-px flex-1 bg-black/15" />
            Selected work
            <span className="h-px flex-1 bg-black/15" />
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,5vw,4.5rem)] font-bold uppercase leading-[0.9] tracking-tight">
            Projects
            <sup className="ml-2 align-super text-[0.3em] font-medium tracking-normal text-black/40">
              0{n}
            </sup>
          </h2>
        </div>

        <ul className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none]">
          {projects.map((proj) => (
            <li
              key={proj.title}
              className="w-[82vw] max-w-md shrink-0 snap-center"
            >
              <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={proj.image}
                  alt={proj.title}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <p className="mt-4 font-display text-xl font-semibold">
                {proj.title}
              </p>
              <p className="mt-1 text-xs text-black/55">{proj.sub}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={proj.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-black px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-white"
                >
                  View project
                </a>
                {proj.github && (
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-black/20 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em]"
                  >
                    Source code
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section
      id="projects"
      ref={root}
      className="relative h-svh overflow-hidden bg-bg"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-70 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]"
      >
        <div className="blob blob-a" />
        <div className="blob blob-b" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-linear-to-b from-[#101a33] to-transparent"
      />

      <div
        ref={mount}
        className="absolute inset-x-0 bottom-[28%] top-[24%] z-[1] md:bottom-[25%] md:top-[25%]"
      />

      {!ready && (
        <div className="pointer-events-none absolute inset-x-0 bottom-[28%] top-[24%] z-[2] grid place-items-center md:bottom-[25%] md:top-[25%]">
          <span className="size-8 animate-spin rounded-full border-2 border-black/15 border-t-black" />
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 px-5 pt-14 text-center md:px-10 md:pt-16">
        <p className="mx-auto flex max-w-md items-center justify-center gap-4 text-[10px] uppercase tracking-[0.3em] text-black/50">
          <span className="h-px flex-1 bg-black/15" />
          Selected work
          <span className="h-px flex-1 bg-black/15" />
        </p>
        <h2 className="mt-3 font-display text-[clamp(2rem,5vw,4.5rem)] font-bold uppercase leading-[0.9] tracking-tight">
          Projects
        </h2>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-10 flex flex-col items-center gap-3 px-5 text-center md:bottom-8 md:gap-4">
        <div key={active} className="fade-up">
          <p className="font-display text-xl font-semibold md:text-2xl">
            {p.title}
          </p>
          <p className="mt-1 text-xs text-black/55">{p.sub}</p>
        </div>

        <div className="flex items-center gap-2">
          {projects.map((proj, i) => (
            <button
              key={proj.title}
              onClick={() => api.current.go(i - active)}
              aria-label={`Go to ${proj.title}`}
              className={`pointer-events-auto h-1.5 rounded-full transition-all duration-300 ${
                i === active
                  ? "w-8 bg-black"
                  : "w-1.5 bg-black/25 hover:bg-black/50"
              }`}
            />
          ))}
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => api.current.go(-1)}
            disabled={active === 0}
            aria-label="Previous project"
            className="hidden size-10 place-items-center rounded-full border border-black/15 transition hover:bg-black hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-inherit sm:grid"
          >
            ←
          </button>
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-black px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] text-white transition hover:bg-black/80"
          >
            View project
          </a>
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-black/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.15em] transition hover:bg-black hover:text-white"
            >
              Source code
            </a>
          )}
          <button
            onClick={() => api.current.go(1)}
            disabled={active === n - 1}
            aria-label="Next project"
            className="hidden size-10 place-items-center rounded-full border border-black/15 transition hover:bg-black hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-inherit sm:grid"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}