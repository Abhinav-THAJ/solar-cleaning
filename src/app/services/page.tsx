"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Leaf, Home, Building2, Factory, Zap } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerChild } from "@/components/AnimationPrimitives";

const services = [
  {
    icon: Home,
    title: "Residential Solar Cleaning",
    tagline: "Your home deserves peak performance.",
    image: "/residential.png",
    benefit: "Restore up to 25% lost output",
    description:
      "Tailored for homeowners with 1–50 panel systems. We clean your panels using purified, mineral-free water and non-abrasive brushes — leaving zero residue, zero streaks, and zero risk of damage.",
    includes: [
      "Soft-brush purified water wash",
      "Panel-by-panel efficiency check",
      "Bird-proofing inspection",
      "Same-day completion",
    ],
    frequency: "Recommended every 3–6 months",
    accent: "#2DD4BF",
  },
  {
    icon: Building2,
    title: "Commercial Solar Maintenance",
    tagline: "Zero disruption. Maximum return.",
    image: "/commercial.png",
    benefit: "Increase annual yield by 20–30%",
    description:
      "Ideal for flat-roof commercial arrays, retail parks, and multi-tenant buildings. We work around your schedule — overnight and weekend slots available — with no interference to your operations.",
    includes: [
      "Fleet-grade cleaning equipment",
      "Performance data reporting",
      "Scheduled maintenance contracts",
      "Priority response times",
    ],
    frequency: "Recommended monthly or quarterly",
    accent: "#5EEAD4",
  },
  {
    icon: Factory,
    title: "Industrial Solar Solutions",
    tagline: "Megawatt scale. Precision results.",
    image: "/industrial.png",
    benefit: "Recover millions in lost energy value",
    description:
      "For utility-scale solar farms and industrial installations. Our industrial crew uses tracked-vehicle-mounted cleaning systems and drone-assisted inspection, delivering consistent output across hundreds of acres.",
    includes: [
      "Autonomous cleaning equipment",
      "Drone-based pre-inspection",
      "Soiling loss modeling",
      "Multi-crew rapid deployment",
    ],
    frequency: "Custom maintenance program",
    accent: "#0D9488",
  },
  {
    icon: Zap,
    title: "24/7 Emergency Cleaning",
    tagline: "When every hour matters.",
    image: "/water-spray.png",
    benefit: "Restore output within 24 hours",
    description:
      "Rapid-response cleaning after dust storms, wildfires (ash deposits), flooding, or unexpected soiling events. On-site within 24 hours. Available to all existing and new clients nationwide.",
    includes: [
      "24-hour response guarantee",
      "National coverage",
      "Real-time ETA tracking",
      "Emergency performance report",
    ],
    frequency: "On-demand — always available",
    accent: "#F59E0B",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 50% 50% at 50% -10%, rgba(45,212,191,0.08), transparent)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10 text-center">
          <FadeIn>
            <span className="section-label">Services</span>
            <h1 className="section-title mt-4 mb-5">
              Precision Cleaning for
              <br />
              <span className="gradient-text">Every Installation</span>
            </h1>
            <p className="text-base max-w-xl mx-auto leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              From single rooftop systems to utility-scale solar farms, we deliver the same standard: certified technicians, measurable results, transparent reporting.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── SERVICE CARDS ── */}
      <section className="pb-28 lg:pb-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col gap-8">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            const isEven = i % 2 === 0;
            return (
              <FadeIn key={svc.title} delay={0.05}>
                <div
                  className="glass-card overflow-hidden"
                  style={{ borderColor: "rgba(255,255,255,0.07)" }}
                >
                  <div className={`grid lg:grid-cols-2 ${isEven ? "" : "lg:[&>*:first-child]:order-2"}`}>
                    {/* Image */}
                    <div className="relative h-64 lg:h-auto min-h-[280px]">
                      <Image
                        src={svc.image}
                        alt={svc.title}
                        fill
                        className="object-cover"
                        quality={88}
                      />
                      <div
                        className={`absolute inset-0 ${
                          isEven
                            ? "bg-gradient-to-r from-transparent to-black/60"
                            : "bg-gradient-to-l from-transparent to-black/60"
                        }`}
                      />
                    </div>

                    {/* Content */}
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center"
                          style={{ background: `${svc.accent}18` }}
                        >
                          <Icon size={18} style={{ color: svc.accent }} />
                        </div>
                      </div>

                      <div
                        className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 self-start"
                        style={{
                          background: `${svc.accent}15`,
                          color: svc.accent,
                        }}
                      >
                        ↑ {svc.benefit}
                      </div>

                      <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2 tracking-tight">
                        {svc.title}
                      </h2>
                      <p className="text-sm font-medium mb-4" style={{ color: svc.accent }}>
                        {svc.tagline}
                      </p>
                      <p className="text-sm leading-relaxed mb-7" style={{ color: "var(--text-secondary)" }}>
                        {svc.description}
                      </p>

                      <div className="flex flex-col gap-2.5 mb-7">
                        {svc.includes.map((item) => (
                          <div key={item} className="flex items-center gap-3">
                            <CheckCircle2 size={15} style={{ color: svc.accent, flexShrink: 0 }} />
                            <span className="text-sm" style={{ color: "rgba(255,255,255,0.75)" }}>
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 mb-7 text-xs" style={{ color: "var(--text-muted)" }}>
                        <Clock size={13} />
                        {svc.frequency}
                      </div>

                      <Link href="/contact" className="btn-primary self-start" style={{ padding: "11px 24px" }}>
                        Book This Service <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* ── WHY CHEMICL-FREE ── */}
      <section
        className="py-20 lg:py-28 border-t"
        style={{ borderColor: "rgba(255,255,255,0.06)", background: "var(--surface-1)" }}
      >
        <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
          <FadeIn>
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: "rgba(45,212,191,0.1)" }}
            >
              <Leaf size={24} style={{ color: "var(--accent)" }} />
            </div>
            <h2 className="section-title mb-5">
              100% Chemical-Free
              <br />
              <span className="gradient-text">Every Time</span>
            </h2>
            <p className="text-base max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              We use only purified deionized water — no soaps, no detergents, no chemicals. This protects your panel coatings, preserves manufacturer warranties, and is safe for runoff into gardens and waterways.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section className="py-24 lg:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-10 text-center">
          <FadeIn>
            <h2 className="section-title mb-5">
              Not Sure Which Service
              <br />
              <span className="gradient-text">Is Right for You?</span>
            </h2>
            <p className="text-base mb-10" style={{ color: "var(--text-secondary)" }}>
              Contact us and we'll assess your system and recommend the right plan — free of charge.
            </p>
            <Link href="/contact" className="btn-primary">
              Get a Free Recommendation <ArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
