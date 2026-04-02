"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Target, Eye, Award, Users } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerChild, ScaleIn } from "@/components/AnimationPrimitives";

const values = [
  {
    icon: Target,
    title: "Precision",
    desc: "Every clean is executed to the millimeter. We don't rush, we don't cut corners.",
  },
  {
    icon: Award,
    title: "Certified",
    desc: "NABCEP-affiliated technicians trained in safe rooftop and ground-mount cleaning.",
  },
  {
    icon: Eye,
    title: "Transparent",
    desc: "Before-and-after output data delivered with every service. You see exactly what we did.",
  },
  {
    icon: Users,
    title: "Reliable",
    desc: "Scheduled maintenance programs with same-technician continuity — we know your system.",
  },
];

const timeline = [
  { year: "2016", event: "Founded in Los Angeles with residential focus", side: "left" },
  { year: "2018", event: "Expanded to commercial rooftop arrays", side: "right" },
  { year: "2020", event: "Launched industrial and solar farm division", side: "left" },
  { year: "2022", event: "Crossed 10,000 systems cleaned milestone", side: "right" },
  { year: "2024", event: "Introduced 24/7 emergency response fleet", side: "left" },
];

export default function AboutPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="relative pt-32 sm:pt-36 lg:pt-44 pb-20 lg:pb-28 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 45% at 60% 0%, rgba(45,212,191,0.07), transparent)",
          }}
        />
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
            {/* Text */}
            <div>
              <FadeIn>
                <span className="section-label">About Us</span>
                <h1 className="section-title mt-4 mb-5">
                  Built on Expertise.
                  <br />
                  <span className="gradient-text">Driven by Output.</span>
                </h1>
                <p className="text-sm sm:text-base leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>
                  SolarClean Pro was founded with a single idea: solar energy's true potential is being wasted by dirty panels. We exist to close that gap — precisely, reliably, and at scale.
                </p>
                <p className="text-sm sm:text-base leading-relaxed mb-8" style={{ color: "var(--text-secondary)" }}>
                  From 5-panel residential systems in suburban backyards to 50-megawatt utility farms in the desert, we bring the same standard of care to every installation we touch.
                </p>
                <Link href="/contact" className="btn-primary">
                  Book a Service <ArrowRight size={16} />
                </Link>
              </FadeIn>
            </div>

            {/* Image */}
            <ScaleIn>
              <div
                className="img-reveal w-full"
                style={{ aspectRatio: "16/10" }}
              >
                <Image
                  src="/about-hero.png"
                  alt="SolarClean Pro professional team"
                  fill
                  className="object-cover"
                  quality={90}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </ScaleIn>
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section
        className="py-20 lg:py-28 border-y"
        style={{ borderColor: "rgba(15,23,42,0.06)", background: "var(--surface-1)" }}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-10 text-center">
          <FadeIn>
            <span className="section-label">Mission</span>
            <h2 className="section-title mt-5 mb-5">
              Maximize solar performance
              <br />
              <span className="gradient-text">through precision cleaning.</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
              The solar industry is growing fast. But uncleaned panels across the country are silently underperforming — wasting clean energy and eroding financial returns. We're solving that with expertise, technology, and an obsession with measurable results.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <FadeIn className="text-center mb-12 lg:mb-16">
            <span className="section-label">Our Values</span>
            <h2 className="section-title mt-4">
              What Sets Us
              <br />
              <span className="gradient-text">Apart</span>
            </h2>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {values.map(({ icon: Icon, title, desc }) => (
              <StaggerChild key={title}>
                <div className="glass-card p-6 sm:p-7 h-full transition-all duration-300 hover:-translate-y-1">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: "rgba(45,212,191,0.1)" }}
                  >
                    <Icon size={18} style={{ color: "var(--accent)" }} />
                  </div>
                  <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {desc}
                  </p>
                </div>
              </StaggerChild>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── TIMELINE — redesigned alternating layout ── */}
      <section
        className="py-20 lg:py-28 border-t"
        style={{ borderColor: "rgba(15,23,42,0.06)", background: "var(--surface-1)" }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <FadeIn className="text-center mb-14 lg:mb-20">
            <span className="section-label">Our Journey</span>
            <h2 className="section-title mt-4">
              A Decade of
              <br />
              <span className="gradient-text">Solar Excellence</span>
            </h2>
          </FadeIn>

          {/* Desktop: alternating two-column timeline | Mobile: single column */}
          <div className="relative">
            {/* Center vertical line (desktop only) */}
            <div
              className="hidden lg:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px"
              style={{ background: "linear-gradient(to bottom, transparent, rgba(45,212,191,0.3) 10%, rgba(45,212,191,0.3) 90%, transparent)" }}
            />

            <div className="flex flex-col gap-0">
              {timeline.map((item, i) => {
                const isLeft = item.side === "left";
                return (
                  <FadeIn key={item.year} delay={i * 0.12}>
                    {/* Desktop: 2-column alternating */}
                    <div className="hidden lg:grid grid-cols-2 gap-0 items-center min-h-[100px]">
                      {/* Left slot */}
                      <div className={`pr-12 ${isLeft ? "text-right" : ""}`}>
                        {isLeft && (
                          <div
                            className="inline-flex flex-col items-end gap-2"
                          >
                            <div
                              className="px-5 py-2 rounded-full text-sm font-bold"
                              style={{
                                background: "rgba(45,212,191,0.1)",
                                border: "1px solid rgba(45,212,191,0.25)",
                                color: "var(--accent)",
                              }}
                            >
                              {item.year}
                            </div>
                            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--text-secondary)" }}>
                              {item.event}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Center dot */}
                      <div className="relative flex items-center pl-12">
                        <div
                          className="absolute left-0 w-3 h-3 rounded-full border-2 -translate-x-[7px]"
                          style={{
                            background: "var(--surface-1)",
                            borderColor: "var(--accent)",
                            boxShadow: "0 0 12px rgba(45,212,191,0.4)",
                          }}
                        />
                        {!isLeft && (
                          <div className="inline-flex flex-col gap-2">
                            <div
                              className="px-5 py-2 rounded-full text-sm font-bold self-start"
                              style={{
                                background: "rgba(45,212,191,0.1)",
                                border: "1px solid rgba(45,212,191,0.25)",
                                color: "var(--accent)",
                              }}
                            >
                              {item.year}
                            </div>
                            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--text-secondary)" }}>
                              {item.event}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Mobile: single column with left line */}
                    <div className="lg:hidden flex gap-5 pb-8 last:pb-0 relative">
                      {i < timeline.length - 1 && (
                        <div
                          className="absolute left-[18px] top-10 bottom-0 w-px"
                          style={{ background: "rgba(45,212,191,0.2)" }}
                        />
                      )}
                      <div className="flex flex-col items-center shrink-0">
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                          style={{
                            background: "rgba(45,212,191,0.1)",
                            border: "1px solid rgba(45,212,191,0.25)",
                            color: "var(--accent)",
                          }}
                        >
                          {item.year.slice(2)}
                        </div>
                      </div>
                      <div className="pt-1.5">
                        <span className="text-xs font-semibold" style={{ color: "var(--accent)" }}>{item.year}</span>
                        <p className="text-sm leading-relaxed mt-1" style={{ color: "var(--text-secondary)" }}>
                          {item.event}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── TECHNICIAN IMAGE FULL WIDTH ── */}
      <section className="relative h-[35vh] sm:h-[40vh] overflow-hidden">
        <Image
          src="/technician.png"
          alt="SolarClean technician at work"
          fill
          className="object-cover object-top"
          quality={90}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 pb-8 sm:pb-12 text-center px-5">
          <FadeIn direction="none">
            <p className="text-[var(--text-primary)] font-medium text-base sm:text-lg">Certified. Insured. On-site within 48 hours.</p>
          </FadeIn>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 lg:py-28">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-10 text-center">
          <FadeIn>
            <h2 className="section-title mb-5">
              Let's Maximize Your
              <br />
              <span className="gradient-text">Panel Output</span>
            </h2>
            <p className="text-sm sm:text-base mb-8 sm:mb-10" style={{ color: "var(--text-secondary)" }}>
              Get a free performance assessment. We'll show you exactly how much efficiency you're losing — and how fast we can get it back.
            </p>
            <Link href="/contact" className="btn-primary">
              Request Assessment <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}


