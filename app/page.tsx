"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

const CALENDLY = "https://calendly.com/hamza-daqa/30min";
const EMAIL = "mailto:hamza.daqa@gmail.com";

type ExperienceItem = {
  name: string;
  src: string;
  description: string;
};

function ExperienceCarousel({ items }: { items: ExperienceItem[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // basic swipe/drag support
  const startX = useRef<number | null>(null);
  const deltaX = useRef<number>(0);

  const safeSetIndex = (next: number) => {
    const n = items.length;
    setIndex(((next % n) + n) % n);
  };

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => {
      safeSetIndex(index + 1);
    }, 3200);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, index]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX;
    deltaX.current = 0;
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return;
    deltaX.current = e.clientX - startX.current;
  };

  const onPointerUp = () => {
    if (startX.current === null) return;

    const threshold = 60; // swipe distance
    if (deltaX.current > threshold) safeSetIndex(index - 1);
    else if (deltaX.current < -threshold) safeSetIndex(index + 1);

    startX.current = null;
    deltaX.current = 0;
  };

  const active = items[index];

  return (
    <div
      className="mt-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slide container */}
      <div
        className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/8 shadow-[0_30px_90px_rgba(0,0,0,0.18)] backdrop-blur-md"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* Subtle glow */}
        <div className="pointer-events-none absolute -top-24 left-1/2 h-[260px] w-[260px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />

        {/* Slide */}
        <div className="relative grid items-center gap-6 p-7 sm:grid-cols-[240px_1fr] sm:p-9">
          {/* Logo */}
          <div className="flex items-center justify-center rounded-2xl border border-white/12 bg-white/6 p-6">
            <Image
              src={active.src}
              alt={`${active.name} logo`}
              width={220}
              height={70}
              className="h-14 w-auto opacity-95"
              priority
            />
          </div>

          {/* Text */}
          <div className="rounded-2xl border border-white/12 bg-white/6 p-6">
            <div className="text-lg font-semibold tracking-tight text-white/95">
              {active.name}
            </div>
            <div className="mt-2 text-sm leading-relaxed text-white/85">
              {active.description}
            </div>

            <div className="mt-4 text-xs text-white/65">
              We’ll share specifics after a quick call.
            </div>
          </div>
        </div>
      </div>

      {/* Dots only (no arrows) */}
      <div className="mt-5 flex items-center justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => safeSetIndex(i)}
            className={`h-2.5 w-2.5 rounded-full transition ${
              i === index ? "bg-white" : "bg-white/30 hover:bg-white/45"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      <div className="mt-3 text-center text-xs text-white/65">
        Be our next success story.
      </div>
    </div>
  );
}

export default function Home() {
  const experienceItems: ExperienceItem[] = useMemo(
    () => [
      {
        name: "MDA",
        src: "/logos/mda.png",
        description:
          "Built internal scripts that take messy engineering files and produce clean, consistent Excel outputs — automatically.",
      },
      {
        name: "KSE Services",
        src: "/logos/kse.png",
        description:
          "Supported operations workflows by turning repetitive reporting steps into reliable automated outputs teams could trust.",
      },
      {
        name: "Amir",
        src: "/logos/amir.png",
        description:
          "Worked close to ops teams to reduce manual reporting and make recurring Excel deliverables faster and error-free.",
      },
    ],
    []
  );

  return (
    <main className="min-h-screen text-white">
      {/* Cluely-style sky background */}
      <div className="relative min-h-screen overflow-hidden bg-[#4f9bff]">
        {/* gradient layers */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6bb6ff] via-[#4f9bff] to-[#2f79ff]" />
        <div className="pointer-events-none absolute inset-0 opacity-40 blur-3xl">
          <div className="absolute -top-24 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-white/30" />
          <div className="absolute top-40 left-24 h-[420px] w-[420px] rounded-full bg-white/10" />
          <div className="absolute top-64 right-24 h-[480px] w-[480px] rounded-full bg-white/10" />
        </div>

        {/* subtle silhouette */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-[260px] opacity-40">
          <svg viewBox="0 0 1440 260" className="h-full w-full">
            <path
              d="M0,220 C180,140 360,240 540,180 C720,120 900,220 1080,150 C1260,80 1350,120 1440,90 L1440,260 L0,260 Z"
              fill="rgba(255,255,255,0.18)"
            />
            <path
              d="M0,240 C220,160 420,250 620,190 C820,130 980,220 1160,170 C1340,120 1400,150 1440,130 L1440,260 L0,260 Z"
              fill="rgba(255,255,255,0.12)"
            />
          </svg>
        </div>

        <div className="relative mx-auto max-w-5xl px-6 py-10 sm:py-14">
          {/* top nav */}
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold tracking-tight text-white/90">
              Dagga
            </div>

            <a
              href={CALENDLY}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(0,0,0,0.18)] ring-1 ring-white/20 backdrop-blur-md hover:bg-white/20"
            >
              Book a 30-min call
            </a>
          </div>

          {/* hero */}
          <section className="mt-16 text-center sm:mt-20">
            <p className="text-sm font-semibold tracking-wide text-white/90">
              Internal automation for ops teams
            </p>

            <h1 className="mt-6 font-serif text-5xl leading-[1.04] tracking-tight sm:text-7xl">
              Replace manual Excel work with code.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Same report format. Same spreadsheet your team expects. Just generated automatically — every time.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={CALENDLY}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#2f66ff] px-7 py-3 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(0,0,0,0.25)] ring-1 ring-white/15 hover:brightness-110"
              >
                Book a 30-min call
              </a>

              <a
                href="#experience"
                className="rounded-full bg-white/15 px-7 py-3 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur-md hover:bg-white/20"
              >
                See experience
              </a>
            </div>
          </section>

          {/* Experience */}
          <section
            id="experience"
            className="mx-auto mt-16 max-w-4xl rounded-3xl border border-white/15 bg-white/8 p-8 shadow-[0_30px_90px_rgba(0,0,0,0.18)] backdrop-blur-md sm:mt-20 sm:p-10"
          >
            <h2 className="text-xl font-semibold tracking-tight text-white/95">
              Our Experience
            </h2>

            <p className="mt-3 text-white/85">
              We build small, surgical automations that remove the weekly “Excel pain” without changing your tools.
            </p>

            <ExperienceCarousel items={experienceItems} />

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={CALENDLY}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#2f66ff] shadow-[0_18px_45px_rgba(0,0,0,0.18)] hover:brightness-105"
              >
                Book a 30-min call
              </a>

              <a
                href={EMAIL}
                className="inline-flex items-center justify-center rounded-full bg-white/15 px-7 py-3 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur-md hover:bg-white/20"
              >
                Email me
              </a>
            </div>
          </section>

          <footer className="mx-auto mt-10 max-w-5xl pb-10 text-center text-xs text-white/65">
            © {new Date().getFullYear()} Dagga
          </footer>
        </div>
      </div>
    </main>
  );
}
