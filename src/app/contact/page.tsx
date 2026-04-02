"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerChild } from "@/components/AnimationPrimitives";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+1 (800) 765-4321", sub: "Mon–Sat 7am–7pm" },
  { icon: Mail, label: "Email", value: "hello@solarclean.pro", sub: "Reply within 2 hours" },
  { icon: MapPin, label: "Service Area", value: "Los Angeles & Surrounding", sub: "CA, AZ, NV coverage" },
  { icon: Clock, label: "Emergency Line", value: "Available 24/7", sub: "storms, ash, urgent events" },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      {/* ── PAGE HERO ── */}
      <section className="relative pt-40 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 45% at 50% -10%, rgba(45,212,191,0.07), transparent)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center relative z-10">
          <FadeIn>
            <span className="section-label">Contact</span>
            <h1 className="section-title mt-4 mb-5">
              Let's Restore Your
              <br />
              <span className="gradient-text">Panel Performance</span>
            </h1>
            <p className="text-base max-w-md mx-auto leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Request a cleaning service, get a free assessment, or ask us anything. We respond within 2 hours.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="pb-28 lg:pb-36">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <FadeIn>
                <h2 className="text-xl font-semibold text-white mb-2">Get in Touch</h2>
                <p className="text-sm leading-relaxed mb-8" style={{ color: "var(--text-secondary)" }}>
                  Our team is standing by. Whether you need a quick quote or want to start a maintenance contract — we'll get back to you fast.
                </p>
              </FadeIn>

              <StaggerContainer className="flex flex-col gap-4">
                {contactInfo.map(({ icon: Icon, label, value, sub }) => (
                  <StaggerChild key={label}>
                    <div
                      className="glass-card p-5 flex items-start gap-4"
                      style={{ borderColor: "rgba(255,255,255,0.07)" }}
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: "rgba(45,212,191,0.1)" }}
                      >
                        <Icon size={17} style={{ color: "var(--accent)" }} />
                      </div>
                      <div>
                        <div className="text-xs font-medium mb-0.5" style={{ color: "var(--accent)" }}>
                          {label}
                        </div>
                        <div className="text-sm font-semibold text-white">{value}</div>
                        <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{sub}</div>
                      </div>
                    </div>
                  </StaggerChild>
                ))}
              </StaggerContainer>

              {/* Guarantee badge */}
              <FadeIn delay={0.3} className="mt-6">
                <div
                  className="rounded-2xl p-5"
                  style={{
                    background: "rgba(45,212,191,0.06)",
                    border: "1px solid rgba(45,212,191,0.15)",
                  }}
                >
                  <h3 className="text-sm font-semibold text-white mb-1.5">Our Response Guarantee</h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    Every inquiry is answered within 2 hours during business hours. Emergency requests receive a callback within 30 minutes — guaranteed.
                  </p>
                </div>
              </FadeIn>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <FadeIn delay={0.1}>
                <div
                  className="rounded-2xl p-8 lg:p-10"
                  style={{
                    background: "var(--surface-1)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="flex flex-col items-center justify-center text-center py-16"
                    >
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                        style={{ background: "rgba(45,212,191,0.12)" }}
                      >
                        <CheckCircle size={32} style={{ color: "var(--accent)" }} />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-3">Request Received!</h3>
                      <p className="text-sm max-w-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        We'll review your request and get back to you within 2 hours. Thank you for choosing SolarClean Pro.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                      <h2 className="text-xl font-semibold text-white mb-1">
                        Request a Cleaning Service
                      </h2>
                      <p className="text-sm mb-2" style={{ color: "var(--text-secondary)" }}>
                        Fill in your details and we'll reach out to schedule your service.
                      </p>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                            Full Name *
                          </label>
                          <input
                            required
                            name="name"
                            value={formState.name}
                            onChange={handleChange}
                            placeholder="Alex Johnson"
                            className="form-input"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                            Phone Number *
                          </label>
                          <input
                            required
                            name="phone"
                            type="tel"
                            value={formState.phone}
                            onChange={handleChange}
                            placeholder="+1 (555) 000-0000"
                            className="form-input"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                          Email Address *
                        </label>
                        <input
                          required
                          name="email"
                          type="email"
                          value={formState.email}
                          onChange={handleChange}
                          placeholder="you@example.com"
                          className="form-input"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                          Service Type
                        </label>
                        <select
                          name="service"
                          value={formState.service}
                          onChange={handleChange}
                          className="form-input"
                          style={{ cursor: "pointer" }}
                        >
                          <option value="" style={{ background: "#111", color: "#fff" }}>Select a service...</option>
                          <option value="residential" style={{ background: "#111", color: "#fff" }}>Residential Cleaning</option>
                          <option value="commercial" style={{ background: "#111", color: "#fff" }}>Commercial Maintenance</option>
                          <option value="industrial" style={{ background: "#111", color: "#fff" }}>Industrial Solutions</option>
                          <option value="emergency" style={{ background: "#111", color: "#fff" }}>24/7 Emergency Cleaning</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium mb-2" style={{ color: "var(--text-secondary)" }}>
                          Message
                        </label>
                        <textarea
                          name="message"
                          value={formState.message}
                          onChange={handleChange}
                          placeholder="Tell us about your system — number of panels, last cleaning date, any specific concerns..."
                          className="form-input form-input-textarea"
                        />
                      </div>

                      <motion.button
                        type="submit"
                        disabled={loading}
                        className="btn-primary justify-center mt-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        style={{
                          opacity: loading ? 0.7 : 1,
                          cursor: loading ? "wait" : "pointer",
                        }}
                      >
                        {loading ? (
                          <>
                            <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="30 60" />
                            </svg>
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send size={15} />
                            Request Cleaning Service
                          </>
                        )}
                      </motion.button>

                      <p className="text-xs text-center" style={{ color: "var(--text-muted)" }}>
                        We never share your information. Response guaranteed within 2 hours.
                      </p>
                    </form>
                  )}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
