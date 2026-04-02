"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [clicking, setClicking] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const dotX = useSpring(mouseX, { damping: 35, stiffness: 900 });
  const dotY = useSpring(mouseY, { damping: 35, stiffness: 900 });
  const ringX = useSpring(mouseX, { damping: 18, stiffness: 180 });
  const ringY = useSpring(mouseY, { damping: 18, stiffness: 180 });

  useEffect(() => {
    if (window.matchMedia("(hover: none)").matches) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
      const el = e.target as HTMLElement;
      setHovering(!!el.closest("a, button, [data-magnetic]"));
    };
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed z-[9998] rounded-full"
        animate={{
          width: hovering ? 52 : clicking ? 28 : 38,
          height: hovering ? 52 : clicking ? 28 : 38,
          borderColor: hovering ? "rgba(45,212,191,0.9)" : "rgba(45,212,191,0.45)",
          scale: clicking ? 0.85 : 1,
        }}
        transition={{ type: "spring", damping: 18, stiffness: 250 }}
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          border: "1.5px solid rgba(45,212,191,0.45)",
        }}
      />
      <motion.div
        className="pointer-events-none fixed z-[9999] rounded-full"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          background: "var(--accent)",
          boxShadow: "0 0 8px rgba(45,212,191,0.8)",
        }}
        animate={{
          width: hovering ? 7 : 5,
          height: hovering ? 7 : 5,
          scale: clicking ? 1.8 : 1,
        }}
        transition={{ type: "spring", damping: 20, stiffness: 500 }}
      />
    </>
  );
}
