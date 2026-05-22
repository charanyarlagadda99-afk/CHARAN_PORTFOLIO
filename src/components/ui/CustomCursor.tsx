"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [cursorState, setCursorState] = useState<"default" | "hover" | "magnetic" | "clicking">("default");
  const [isVisible, setIsVisible] = useState(false);
  
  // Mouse position
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth position for the outer ring
  const springConfig = { stiffness: 80, damping: 20 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Check if device is mobile
    if (window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      const isMagnetic = target.closest('[data-magnetic="true"]');
      const isClickable = target.tagName.toLowerCase() === "a" ||
                          target.tagName.toLowerCase() === "button" ||
                          target.closest("a") ||
                          target.closest("button");

      if (isMagnetic) {
        setCursorState("magnetic");
      } else if (isClickable) {
        setCursorState("hover");
      } else {
        setCursorState("default");
      }
    };

    const handleMouseDown = () => {
      setCursorState("clicking");
    };

    const handleMouseUp = (e: MouseEvent) => {
      // Re-evaluate state on mouse up based on current target
      const target = e.target as HTMLElement;
      const isMagnetic = target.closest('[data-magnetic="true"]');
      const isClickable = target.tagName.toLowerCase() === "a" ||
                          target.tagName.toLowerCase() === "button" ||
                          target.closest("a") ||
                          target.closest("button");
      
      if (isMagnetic) {
        setCursorState("magnetic");
      } else if (isClickable) {
        setCursorState("hover");
      } else {
        setCursorState("default");
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [mouseX, mouseY]);

  if (!isVisible) return null;

  // Dot styles
  let dotScale = 1;
  if (cursorState === "hover") dotScale = 3;
  if (cursorState === "magnetic") dotScale = 3; // or hide it? The prompt says "Keep existing dot (6px #4F46E5)... On clicking: dot scales to 0.8"
  if (cursorState === "clicking") dotScale = 0.8;

  // Ring styles
  let ringScale = 1;
  let ringOpacity = 0.3;
  let ringBg = "transparent";

  if (cursorState === "hover") {
    ringScale = 0.5;
    ringOpacity = 0;
  } else if (cursorState === "magnetic") {
    ringScale = 2.5;
    ringOpacity = 1;
    ringBg = "rgba(79, 70, 229, 0.15)";
  } else if (cursorState === "clicking") {
    ringScale = 0.8;
    ringOpacity = 0.5;
  }

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-[6px] h-[6px] bg-[#4F46E5] rounded-full pointer-events-none z-[9999]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: dotScale,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />

      <motion.div
        className="fixed top-0 left-0 w-[32px] h-[32px] border-[1.5px] border-[#4F46E5] rounded-full pointer-events-none z-[9998]"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: ringScale,
          opacity: ringOpacity,
          backgroundColor: ringBg,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />
    </>
  );
}
