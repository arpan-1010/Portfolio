export const instant = false;

import Loader from "@/components/Loader";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Research from "@/components/Research";
import Contact from "@/components/Contact";
import { Suspense } from "react";

export default function Page() {
  return (
    <>
    <Suspense fallback={null}>
      <Loader />
      <main>
        <Hero />
        <div
          aria-hidden
          className="h-[14vh] bg-[linear-gradient(to_bottom,#ecebe7_0%,#cfe3dd_35%,#5f9a92_70%,#0a2a2d_100%)]"
        />
        <About />
        <Experience />
        <Projects />
        <Research />
        <Contact />
      </main>
      </Suspense>
    </>
  );
}