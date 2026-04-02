"use client";

import Link from "next/link";
import { Zap, Mail, Phone, MapPin, Instagram, Linkedin, Twitter } from "lucide-react";
import { motion } from "framer-motion";

const footerLinks = {
  Services: [
    { label: "Residential Cleaning", href: "/services" },
    { label: "Commercial Cleaning", href: "/services" },
    { label: "Industrial Solutions", href: "/services" },
    { label: "24/7 Emergency", href: "/services" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Book Service", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer
      className="relative pt-20 pb-8 border-t"
      style={{ borderColor: "rgba(15,23,42,0.06)", background: "var(--surface-1)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b"
          style={{ borderColor: "rgba(15,23,42,0.06)" }}
        >
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--accent)" }}>
                <Zap size={16} color="#000" strokeWidth={2.5} />
              </div>
              <span className="text-[var(--text-primary)] font-bold text-lg tracking-tight">
                Solar<span style={{ color: "var(--accent)" }}>Clean</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
              Precision solar panel cleaning that maximizes energy output and protects your investment.
            </p>
            <div className="flex gap-3">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    background: "rgba(15,23,42,0.06)",
                    border: "1px solid rgba(15,23,42,0.08)",
                    color: "rgba(15,23,42,0.5)",
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-5 tracking-wide">{category}</h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors duration-200 hover:text-[var(--text-primary)]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-5 tracking-wide">Contact</h4>
            <ul className="flex flex-col gap-4">
              {[
                { Icon: Phone, text: "+1 (800) 765-4321" },
                { Icon: Mail, text: "hello@solarclean.pro" },
                { Icon: MapPin, text: "Los Angeles, CA" },
              ].map(({ Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: "rgba(45,212,191,0.1)" }}
                  >
                    <Icon size={14} style={{ color: "var(--accent)" }} />
                  </div>
                  <span className="text-sm" style={{ color: "var(--text-secondary)" }}>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <p className="text-xs" style={{ color: "var(--text-muted)" }}>
            © {new Date().getFullYear()} SolarClean Pro. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((t) => (
              <a key={t} href="#" className="text-xs transition-colors hover:text-[var(--text-primary)]"
                style={{ color: "var(--text-muted)" }}>
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}


