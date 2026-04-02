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
  { year: "2016", event: "Founded in Los Angeles with residential focus" },
  { year: "2018", event: "Expanded to commercial rooftop arrays" },
  { year: "2020", event: "Launched industrial and solar farm division" },
  { year: "2022", event: "Crossed 10,000 systems cleaned milestone" },
  { year: "2024", event: "Introduced 24/7 emergency response fleet" },
];

export default function AboutPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="relative pt-40 pb-28 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 45% at 60% 0%, rgba(45,212,191,0.07), transparent)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <FadeIn>
                <span className="section-label">About Us</span>
                <h1 className="section-title mt-4 mb-6">
                  Built on Expertise.
                  <br />
                  <span className="gradient-text">Driven by Output.</span>
                </h1>
                <p className="text-base leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
                  SolarClean Pro was founded with a single idea: solar energy's true potential is being wasted by dirty panels. We exist to close that gap — precisely, reliably, and at scale.
                </p>
                <p className="text-base leading-relaxed mb-10" style={{ color: "var(--text-secondary)" }}>
                  From 5-panel residential systems in suburban backyards to 50-megawatt utility farms in the desert, we bring the same standard of care to every installation we touch.
                </p>
                <Link href="/contact" className="btn-primary">
                  Book a Service <ArrowRight size={16} />
                </Link>
              </FadeIn>
            </div>

            <ScaleIn>
              <div className="img-reveal rounded-2xl overflow-hidden" style={{ aspectRatio: "16/10" }}>
                <Image
                  src="/about-hero.png"
                  alt="SolarClean Pro professional team"
                  fill
                  className="object-cover"
                  quality={90}
                />
              </div>
            </ScaleIn>
          </div>
        </div>
      </section>

      {/* ── MISSION ── */}
      <section
        className="py-24 lg:py-32 border-y"
        style={{ borderColor: "rgba(255,255,255,0.06)", background: "var(--surface-1)" }}
      >
        <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
          <FadeIn>
            <span className="section-label">Mission</span>
            <h2 className="section-title mt-5 mb-6">
              Maximize solar performance
              <br />
              <span className="gradient-text">through precision cleaning.</span>
            </h2>
            <p className="text-base leading-relaxed max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
              The solar industry is growing fast. But uncleaned panels across the country are silently underperforming — wasting clean energy and eroding financial returns. We're solving that with expertise, technology, and an obsession with measurable results.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-28 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <FadeIn className="text-center mb-16">
            <span className="section-label">Our Values</span>
            <h2 className="section-title mt-4">
              What Sets Us
              <br />
              <span className="gradient-text">Apart</span>
            </h2>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map(({ icon: Icon, title, desc }) => (
              <StaggerChild key={title}>
                <div
                  className="glass-card p-7 h-full transition-all duration-300 hover:-translate-y-1"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{ background: "rgba(45,212,191,0.1)" }}
                  >
                    <Icon size={20} style={{ color: "var(--accent)" }} />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-3">{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {desc}
                  </p>
                </div>
              </StaggerChild>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section
        className="py-28 lg:py-36 border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)", background: "var(--surface-1)" }}
      >
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <FadeIn className="text-center mb-16">
            <span className="section-label">Our Journey</span>
            <h2 className="section-title mt-4">
              A Decade of
              <br />
              <span className="gradient-text">Solar Excellence</span>
            </h2>
          </FadeIn>

          <StaggerContainer className="flex flex-col gap-0">
            {timeline.map((item, i) => (
              <StaggerChild key={item.year}>
                <div className="flex gap-8 items-start pb-10 last:pb-0 relative">
                  {/* Line */}
                  {i < timeline.length - 1 && (
                    <div
                      className="absolute left-[35px] top-12 bottom-0 w-px"
                      style={{ background: "var(--border)" }}
                    />
                  )}
                  {/* Year badge */}
                  <div
                    className="w-[70px] h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{
                      background: "rgba(45,212,191,0.1)",
                      border: "1px solid rgba(45,212,191,0.2)",
                      color: "var(--accent)",
                    }}
                  >
                    {item.year}
                  </div>
                  <p className="text-sm leading-relaxed pt-2" style={{ color: "var(--text-secondary)" }}>
                    {item.event}
                  </p>
                </div>
              </StaggerChild>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── TECHNICIAN IMAGE FULL WIDTH ── */}
      <section className="relative h-[45vh] overflow-hidden">
        <Image
          src="/technician.png"
          alt="SolarClean technician at work"
          fill
          className="object-cover object-top"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 pb-12 text-center">
          <FadeIn direction="none">
            <p className="text-white font-medium text-lg">Certified. Insured. On-site within 48 hours.</p>
          </FadeIn>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center">
          <FadeIn>
            <h2 className="section-title mb-5">
              Let's Maximize Your
              <br />
              <span className="gradient-text">Panel Output</span>
            </h2>
            <p className="text-base mb-10" style={{ color: "var(--text-secondary)" }}>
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
