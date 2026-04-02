"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { MagneticButton } from "./AdvancedAnimations";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const textColorStyle = isHome && !scrolled ? "#fff" : "var(--text-primary)";
  const inactiveTextColorStyle = isHome && !scrolled ? "rgba(255,255,255,0.7)" : "var(--text-secondary)";

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 sm:pt-6 px-4 pointer-events-none">
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-auto flex items-center justify-between px-2 py-2 w-full max-w-3xl rounded-full"
          style={{
            background: scrolled ? "rgba(255, 255, 255, 0.85)" : "transparent",
            backdropFilter: scrolled ? "blur(16px) saturate(200%)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(16px) saturate(200%)" : "none",
            border: scrolled ? "1px solid rgba(15, 23, 42, 0.08)" : "1px solid transparent",
            boxShadow: scrolled ? "0 4px 20px rgba(0, 0, 0, 0.03)" : "none",
            transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {/* Logo */}
          <Link href="/" className="ml-4 mr-2 sm:mr-8 flex items-center gap-2 group">
            <Image
              src="/logo.png"
              alt="SolarClean Logo"
              width={24}
              height={24}
              className="object-contain rounded-sm"
              style={{ filter: isHome && !scrolled ? "brightness(0) invert(1)" : "none" }}
            />
            <span
              className="font-semibold text-sm tracking-tight opacity-90 group-hover:opacity-100 transition-all duration-400"
              style={{ color: textColorStyle }}
            >
              SolarClean
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-xs font-medium transition-colors duration-300"
                  style={{ color: active ? textColorStyle : inactiveTextColorStyle }}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full"
                      style={{ background: "rgba(15,23,42,0.04)" }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span
                    className="relative z-10 transition-colors"
                  >
                    {link.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <MagneticButton>
              <Link
                href="/contact"
                data-magnetic
                className="btn-primary text-xs tracking-wide mr-1"
                style={{ padding: "8px 20px" }}
              >
                Book Service
              </Link>
            </MagneticButton>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 mr-1 rounded-full transition-colors"
            style={{
              color: textColorStyle,
              background: isHome && !scrolled ? "rgba(255, 255, 255, 0.1)" : "rgba(15, 23, 42, 0.04)",
            }}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </motion.nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col pt-32 px-6 pb-8"
            style={{
              background: "rgba(255,255,255,0.98)",
              backdropFilter: "blur(20px)",
            }}
          >
            <div className="flex flex-col gap-6 items-center w-full h-full justify-center">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                >
                  <Link
                    href={link.href}
                    className="block text-3xl font-semibold tracking-tight"
                    style={{
                      color: pathname === link.href ? "var(--text-primary)" : "var(--text-secondary)",
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="mt-8 relative z-10 w-full max-w-xs"
              >
                <Link href="/contact" className="btn-primary w-full justify-center py-4 text-base">
                  Book Service
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
