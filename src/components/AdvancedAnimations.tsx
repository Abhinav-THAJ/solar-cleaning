"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";

// 1. WordReveal: Cinematic text reveal
export function WordReveal({
  text,
  delay = 0,
  className = "",
  as: Tag = "span",
}: {
  text: string;
  delay?: number;
  className?: string;
  as?: any;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const words = text.split(" ");

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ perspective: "1000px", display: "inline-flex", flexWrap: "wrap", gap: "0 0.25em" }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, rotateX: 90, y: 40, filter: "blur(10px)" }}
          animate={
            isInView
              ? { opacity: 1, rotateX: 0, y: 0, filter: "blur(0px)" }
              : {}
          }
          transition={{
            duration: 0.8,
            delay: delay + i * 0.08,
            ease: [0.2, 0.65, 0.3, 0.9],
          }}
          style={{ display: "inline-block", transformOrigin: "bottom center" }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}

// 2. GlitchText: GTA style RGB split hover effect
export function GlitchText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const [active, setActive] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const trigger = () => {
    setActive(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setActive(false), 600);
  };

  return (
    <span
      className={`relative inline-block select-none ${className}`}
      onMouseEnter={trigger}
    >
      <AnimatePresence>
        {active && (
          <motion.span
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: -3, opacity: 0.8 }}
            exit={{ x: 0, opacity: 0 }}
            className="absolute top-0 left-0 text-cyan-400 mix-blend-multiply"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 45%, 0 45%)" }}
          >
            {text}
          </motion.span>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {active && (
          <motion.span
            initial={{ x: 0, opacity: 0 }}
            animate={{ x: 3, opacity: 0.8 }}
            exit={{ x: 0, opacity: 0 }}
            className="absolute top-0 left-0 text-pink-500 mix-blend-multiply"
            style={{ clipPath: "polygon(0 55%, 100% 55%, 100% 100%, 0 100%)" }}
          >
            {text}
          </motion.span>
        )}
      </AnimatePresence>
      {text}
    </span>
  );
}

// 3. MagneticButton: Physics based hover pull
export function MagneticButton({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.25, y: middleY * 0.25 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

// 4. CountUp: Animated number counter
export function CountUp({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  useEffect(() => {
    if (!isInView) return;
    let startTimestamp: number;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeProgress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

// 5. ClipReveal: Cinematic image wiping
export function ClipReveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <div ref={ref} className="relative overflow-hidden w-full h-full">
      <motion.div
        initial={{ clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" }}
        animate={isInView ? { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" } : {}}
        transition={{ duration: 1.2, delay, ease: [0.76, 0, 0.24, 1] }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

// 6. Marquee: Infinite scrolling text strip
export function Marquee({ items }: { items: string[] }) {
  return (
    <div className="flex w-full overflow-hidden whitespace-nowrap bg-[var(--surface-primary)] py-4 border-y border-[rgba(15,23,42,0.1)]">
      <motion.div
        className="flex gap-8 px-4"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ ease: "linear", duration: 25, repeat: Infinity }}
      >
        {[...items, ...items, ...items].map((item, i) => (
          <span key={i} className="text-sm font-bold tracking-widest uppercase text-[var(--accent)] flex items-center gap-8">
            {item} <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-primary)] opacity-50 block" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// 7. ParticleField: GTA grain background
export function ParticleField({ count = 30 }: { count?: number }) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-[0.15]">
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-[var(--text-primary)]"
          initial={{
            x: Math.random() * 100 + "vw",
            y: Math.random() * 100 + "vh",
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            y: [null, Math.random() * -100 + "vh"],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10,
          }}
        />
      ))}
    </div>
  );
}

// 8. LineDraw: SVG dynamic path draw
export function LineDraw({ className = "", delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <div ref={ref} className={className}>
      <svg width="100%" height="2" preserveAspectRatio="none">
        <motion.line
          x1="0" y1="1" x2="100%" y2="1"
          stroke="var(--accent)" strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
          transition={{ duration: 1, ease: "circOut", delay }}
        />
      </svg>
    </div>
  );
}

// 9. TextScramble: Hacker/Cyberpunk text reveal
export function TextScramble({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  const [displayText, setDisplayText] = useState(text);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const chars = "!<>-_\\\\/[]{}—=+*^?#________";

  useEffect(() => {
    if (!isInView) return;
    
    let frame = 0;
    const length = text.length;
    let timeout: ReturnType<typeof setTimeout>;

    setTimeout(() => {
      const run = () => {
        let result = "";
        let complete = 0;
        
        for (let i = 0; i < length; i++) {
          if (frame >= i * 2) {
            result += text[i];
            complete++;
          } else {
            result += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        
        setDisplayText(result);
        
        if (complete !== length) {
          frame++;
          requestAnimationFrame(run);
        }
      };
      run();
    }, delay * 1000);

  }, [isInView, text, delay]);

  return <span ref={ref} className={className}>{displayText}</span>;
}

// 10. CyberBorder: Animated neon border
export function CyberBorder({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative group ${className}`}>
      <motion.div
        className="absolute -inset-[2px] rounded-xl z-0 pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "linear-gradient(90deg, #1D4ED8, #2dd4bf, #1D4ED8)",
          backgroundSize: "200% 100%"
        }}
        animate={{ backgroundPosition: ["0% 0%", "200% 0%"] }}
        transition={{ duration: 3, ease: "linear", repeat: Infinity }}
      />
      <div className="relative z-10 w-full h-full bg-[var(--surface-0)] rounded-xl border border-[rgba(15,23,42,0.1)]">
        {children}
      </div>
    </div>
  );
}
