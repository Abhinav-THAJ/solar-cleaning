"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, Star, Zap, Shield, TrendingUp } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerChild, ScaleIn } from "@/components/AnimationPrimitives";

const services = [
  {
    icon: "🏠",
    title: "Residential",
    desc: "Precision cleaning for home solar systems. Recover lost efficiency with every visit.",
    tag: "Most Popular",
  },
  {
    icon: "🏢",
    title: "Commercial",
    desc: "Scheduled maintenance for business rooftop arrays. Zero disruption, maximum output.",
    tag: null,
  },
  {
    icon: "🏭",
    title: "Industrial",
    desc: "Fleet-scale cleaning for solar farms and utility installations. Performance guaranteed.",
    tag: null,
  },
  {
    icon: "⚡",
    title: "24/7 Emergency",
    desc: "Rapid-response cleaning after storms, dust events, or system performance drops.",
    tag: "Available Now",
  },
];

const stats = [
  { value: "30%", label: "Average efficiency gain" },
  { value: "500+", label: "Systems cleaned monthly" },
  { value: "98%", label: "Client retention rate" },
  { value: "24/7", label: "Emergency response" },
];

const steps = [
  {
    num: "01",
    title: "Inspection",
    desc: "We assess panel condition, soiling levels, and identify any damage before cleaning begins.",
  },
  {
    num: "02",
    title: "Deep Clean",
    desc: "Using purified water and soft-brush systems, we remove dust, grime, bird droppings, and mineral deposits — zero chemicals.",
  },
  {
    num: "03",
    title: "Performance Check",
    desc: "Post-clean output readings confirm restored efficiency. Full report delivered same day.",
  },
];

const whyPoints = [
  "Dust and soiling can cut solar output by 20–30% within weeks",
  "Annual cleaning pays for itself in returned energy yield",
  "Uncleaned panels degrade faster — cleaning extends system life",
  "Monitoring data shows output spikes immediately after service",
];

export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        {/* Parallax BG */}
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY }}>
          <Image
            src="/hero-cleaning.png"
            alt="Professional solar panel cleaning at golden hour"
            fill
            priority
            className="object-cover object-center"
            quality={95}
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
        </motion.div>

        {/* Hero Content */}
        <motion.div
          className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pb-28 pt-40"
          style={{ opacity: heroOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{
              background: "rgba(45,212,191,0.12)",
              border: "1px solid rgba(45,212,191,0.25)",
            }}
          >
            <Zap size={12} style={{ color: "var(--accent)" }} />
            <span className="text-xs font-medium tracking-widest uppercase" style={{ color: "var(--accent)" }}>
              Certified Solar Maintenance
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="text-white font-bold tracking-tight leading-[1.05] mb-6"
            style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}
          >
            Maximize Solar
            <br />
            <span className="gradient-text">Efficiency.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg lg:text-xl max-w-xl mb-10 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            Professional solar panel cleaning that restores peak output, protects your investment, and pays for itself in recovered energy.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <Link href="/contact" className="btn-primary">
              Book Service <ArrowRight size={16} />
            </Link>
            <Link href="/services" className="btn-secondary">
              View Services
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-widest uppercase" style={{ color: "rgba(255,255,255,0.35)" }}>
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            <ChevronDown size={18} style={{ color: "rgba(255,255,255,0.35)" }} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="py-14 border-y" style={{ borderColor: "rgba(255,255,255,0.06)", background: "var(--surface-1)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s) => (
              <StaggerChild key={s.label}>
                <div className="text-center">
                  <div className="stat-number gradient-text mb-1">{s.value}</div>
                  <div className="text-sm" style={{ color: "var(--text-secondary)" }}>{s.label}</div>
                </div>
              </StaggerChild>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── WHY CLEANING MATTERS ── */}
      <section className="py-28 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <FadeIn>
                <span className="section-label">Why It Matters</span>
                <h2 className="section-title mt-4 mb-6">
                  Dirty Panels Cost You<br />
                  <span className="gradient-text">Real Money</span>
                </h2>
                <p className="text-base leading-relaxed mb-10" style={{ color: "var(--text-secondary)" }}>
                  Solar panels are precision instruments degraded by dust, pollen, bird droppings, and pollution. Even a thin layer of grime creates measurable efficiency loss — and it compounds every week left untreated.
                </p>
              </FadeIn>
              <StaggerContainer className="flex flex-col gap-4">
                {whyPoints.map((point) => (
                  <StaggerChild key={point}>
                    <div className="flex items-start gap-4">
                      <CheckCircle2 size={18} style={{ color: "var(--accent)", marginTop: 2, flexShrink: 0 }} />
                      <span className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        {point}
                      </span>
                    </div>
                  </StaggerChild>
                ))}
              </StaggerContainer>
              <FadeIn delay={0.3} className="mt-10">
                <Link href="/services" className="btn-secondary">
                  See How We Clean <ArrowRight size={15} />
                </Link>
              </FadeIn>
            </div>

            <ScaleIn className="relative">
              <div className="img-reveal rounded-2xl overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <Image
                  src="/before-after.png"
                  alt="Before and after solar panel cleaning comparison"
                  fill
                  className="object-cover"
                  quality={90}
                />
              </div>
              {/* Float badge */}
              <div
                className="absolute -bottom-5 -left-5 glass-card px-5 py-4 flex items-center gap-3"
              >
                <TrendingUp size={20} style={{ color: "var(--accent)" }} />
                <div>
                  <div className="text-sm font-bold text-white">Up to 30%</div>
                  <div className="text-xs" style={{ color: "var(--text-secondary)" }}>Efficiency restored</div>
                </div>
              </div>
            </ScaleIn>
          </div>
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section className="py-28 lg:py-36" style={{ background: "var(--surface-1)" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <FadeIn className="text-center mb-16">
            <span className="section-label">Services</span>
            <h2 className="section-title mt-4">
              Every Installation,<br />
              <span className="gradient-text">Every Scale</span>
            </h2>
          </FadeIn>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((svc) => (
              <StaggerChild key={svc.title}>
                <div
                  className="glass-card p-7 flex flex-col gap-4 h-full transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/30 cursor-pointer"
                  style={{ borderColor: "rgba(255,255,255,0.07)" }}
                >
                  {svc.tag && (
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full self-start"
                      style={{
                        background: "rgba(45,212,191,0.12)",
                        color: "var(--accent)",
                      }}
                    >
                      {svc.tag}
                    </span>
                  )}
                  <span className="text-3xl">{svc.icon}</span>
                  <h3 className="text-lg font-semibold text-white">{svc.title}</h3>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: "var(--text-secondary)" }}>
                    {svc.desc}
                  </p>
                  <Link
                    href="/services"
                    className="text-sm font-medium flex items-center gap-1 group"
                    style={{ color: "var(--accent)" }}
                  >
                    Learn more
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </StaggerChild>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-28 lg:py-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <FadeIn className="text-center mb-20">
            <span className="section-label">Our Process</span>
            <h2 className="section-title mt-4">
              Simple. Precise.
              <br />
              <span className="gradient-text">Guaranteed.</span>
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 relative">
            {/* Connector line */}
            <div
              className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(45,212,191,0.3), transparent)" }}
            />

            {steps.map((step, i) => (
              <FadeIn key={step.num} delay={i * 0.18} className="relative">
                <div className="text-center px-8 py-10">
                  <div
                    className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 relative"
                    style={{ background: "rgba(45,212,191,0.08)", border: "1px solid rgba(45,212,191,0.2)" }}
                  >
                    <span
                      className="text-3xl font-black"
                      style={{ color: "var(--accent)", fontVariantNumeric: "tabular-nums" }}
                    >
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {step.desc}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── SOLAR FARM FULL-WIDTH IMAGE ── */}
      <section className="relative h-[50vh] lg:h-[65vh] overflow-hidden">
        <Image
          src="/solar-farm.png"
          alt="Large solar farm under sunlight"
          fill
          className="object-cover"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80" />
        <div className="absolute inset-0 flex items-center justify-center">
          <FadeIn direction="none" className="text-center max-w-2xl px-6">
            <p className="text-xl lg:text-3xl font-light text-white leading-relaxed" style={{ letterSpacing: "-0.01em" }}>
              "Every megawatt-hour your dirty panels aren't producing is money left on the table — permanently."
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="w-8 h-px" style={{ background: "var(--accent)" }} />
              <span className="text-sm font-medium" style={{ color: "var(--accent)" }}>
                SolarClean Engineering Team
              </span>
              <div className="w-8 h-px" style={{ background: "var(--accent)" }} />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section className="py-28 lg:py-36">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center">
          <FadeIn>
            <div className="flex justify-center gap-1 mb-8">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={18} fill="var(--accent)" style={{ color: "var(--accent)" }} />
              ))}
            </div>
            <blockquote
              className="text-2xl lg:text-3xl font-light leading-relaxed text-white mb-8"
              style={{ letterSpacing: "-0.015em" }}
            >
              "After SolarClean's first visit, our system output jumped 24%. Three visits in, we're producing more than we did the week our panels were installed. The ROI is undeniable."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-black text-sm"
                style={{ background: "var(--accent)" }}
              >
                MR
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-white">Marcus Reyes</div>
                <div className="text-xs" style={{ color: "var(--text-secondary)" }}>
                  Commercial Property Manager, Phoenix AZ
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section
        className="py-24 lg:py-32 relative overflow-hidden"
        style={{ background: "var(--surface-1)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(45,212,191,0.08), transparent)",
          }}
        />
        <div className="relative max-w-3xl mx-auto px-6 lg:px-10 text-center">
          <FadeIn>
            <Shield size={32} style={{ color: "var(--accent)", margin: "0 auto 1.5rem" }} />
            <h2 className="section-title mb-5">
              Ready to Recover
              <br />
              <span className="gradient-text">Lost Performance?</span>
            </h2>
            <p className="text-base mb-10 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Join 500+ property owners who've seen immediate gains from a single professional cleaning. Book your assessment — it's free.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Book Free Assessment <ArrowRight size={16} />
              </Link>
              <Link href="/about" className="btn-secondary">
                Learn About Us
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
