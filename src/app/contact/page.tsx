"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerChild } from "@/components/AnimationPrimitives";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+1 (800) 765-4321", sub: "Mon–Sat 7am–7pm" },
  { icon: Mail, label: "Email", value: "hello@solarclean.pro", sub: "Reply within 2 hours" },
  { icon: MapPin, label: "Service Area", value: "Los Angeles & Surrounding", sub: "CA, AZ, NV coverage" },
  { icon: Clock, label: "Emergency Line", value: "Available 24/7", sub: "Storms, ash, urgent events" },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({ name: "", phone: "", email: "", service: "", message: "" });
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
      <section className="relative pt-32 sm:pt-36 lg:pt-44 pb-14 sm:pb-16 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 55% 45% at 50% -10%, rgba(45,212,191,0.07), transparent)" }}
        />
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 text-center relative z-10">
          <FadeIn>
            <span className="section-label">Contact</span>
            <h1 className="section-title mt-4 mb-4 sm:mb-5">
              Let's Restore Your
              <br />
              <span className="gradient-text">Panel Performance</span>
            </h1>
            <p className="text-sm sm:text-base max-w-md mx-auto leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Request a cleaning service, get a free assessment, or ask us anything. We respond within 2 hours.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="pb-20 sm:pb-28 lg:pb-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-16">

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <FadeIn>
                <h2 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)] mb-2">Get in Touch</h2>
                <p className="text-sm leading-relaxed mb-6 sm:mb-8" style={{ color: "var(--text-secondary)" }}>
                  Our team is standing by. Whether you need a quick quote or want to start a maintenance contract — we'll get back to you fast.
                </p>
              </FadeIn>

              <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4">
                {contactInfo.map(({ icon: Icon, label, value, sub }) => (
                  <StaggerChild key={label}>
                    <div className="glass-card p-4 sm:p-5 flex items-start gap-3 sm:gap-4">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: "rgba(45,212,191,0.1)" }}>
                        <Icon size={15} style={{ color: "var(--accent)" }} />
                      </div>
                      <div>
                        <div className="text-xs font-medium mb-0.5" style={{ color: "var(--accent)" }}>{label}</div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">{value}</div>
                        <div className="text-xs mt-0.5" style={{ color: "var(--text-muted)" }}>{sub}</div>
                      </div>
                    </div>
                  </StaggerChild>
                ))}
              </StaggerContainer>

              <FadeIn delay={0.3} className="mt-5 sm:mt-6">
                <div className="rounded-2xl p-4 sm:p-5"
                  style={{ background: "rgba(45,212,191,0.06)", border: "1px solid rgba(45,212,191,0.15)" }}>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">Our Response Guarantee</h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    Every inquiry is answered within 2 hours during business hours. Emergency requests receive a callback within 30 minutes — guaranteed.
                  </p>
                </div>
              </FadeIn>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <FadeIn delay={0.1}>
                <div className="rounded-2xl p-6 sm:p-8 lg:p-10"
                  style={{ background: "var(--surface-1)", border: "1px solid rgba(15,23,42,0.08)" }}>
                  {submitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="flex flex-col items-center justify-center text-center py-12 sm:py-16"
                    >
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mb-5 sm:mb-6"
                        style={{ background: "rgba(45,212,191,0.12)" }}>
                        <CheckCircle size={28} style={{ color: "var(--accent)" }} />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)] mb-3">Request Received!</h3>
                      <p className="text-sm max-w-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                        We'll review your request and get back to you within 2 hours. Thank you for choosing SolarClean Pro.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
                      <div>
                        <h2 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)] mb-1">Request a Cleaning Service</h2>
                        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                          Fill in your details and we'll reach out to schedule.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                        <div>
                          <label className="block text-xs font-medium mb-2" style={{ color: "var(--text-secondary)" }}>Full Name *</label>
                          <input required name="name" value={formState.name} onChange={handleChange}
                            placeholder="Alex Johnson" className="form-input" />
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-2" style={{ color: "var(--text-secondary)" }}>Phone Number *</label>
                          <input required name="phone" type="tel" value={formState.phone} onChange={handleChange}
                            placeholder="+1 (555) 000-0000" className="form-input" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium mb-2" style={{ color: "var(--text-secondary)" }}>Email Address *</label>
                        <input required name="email" type="email" value={formState.email} onChange={handleChange}
                          placeholder="you@example.com" className="form-input" />
                      </div>

                      <div>
                        <label className="block text-xs font-medium mb-2" style={{ color: "var(--text-secondary)" }}>Service Type</label>
                        <select name="service" value={formState.service} onChange={handleChange}
                          className="form-input" style={{ cursor: "pointer" }}>
                          <option value="" style={{ background: "#111", color: "#fff" }}>Select a service...</option>
                          <option value="residential" style={{ background: "#111", color: "#fff" }}>Residential Cleaning</option>
                          <option value="commercial" style={{ background: "#111", color: "#fff" }}>Commercial Maintenance</option>
                          <option value="industrial" style={{ background: "#111", color: "#fff" }}>Industrial Solutions</option>
                          <option value="emergency" style={{ background: "#111", color: "#fff" }}>24/7 Emergency Cleaning</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium mb-2" style={{ color: "var(--text-secondary)" }}>Message</label>
                        <textarea name="message" value={formState.message} onChange={handleChange}
                          placeholder="Tell us about your system — panel count, last cleaning date, specific concerns..."
                          className="form-input form-input-textarea" />
                      </div>

                      <motion.button type="submit" disabled={loading} className="btn-primary justify-center mt-1"
                        whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        style={{ opacity: loading ? 0.7 : 1, cursor: loading ? "wait" : "pointer" }}>
                        {loading ? (
                          <>
                            <svg className="animate-spin" width="15" height="15" viewBox="0 0 24 24" fill="none">
                              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="30 60" />
                            </svg>
                            Sending...
                          </>
                        ) : (
                          <><Send size={14} /> Request Cleaning Service</>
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


