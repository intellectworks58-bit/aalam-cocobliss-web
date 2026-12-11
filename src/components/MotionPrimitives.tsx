"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollProgressBar({
  colorClass = "bg-[#7A1818]/80",
}: {
  colorClass?: string;
}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className={`fixed top-0 left-0 right-0 h-[2px] origin-left z-50 ${colorClass}`}
      aria-hidden="true"
    />
  );
}

interface RevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
  distance?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  distance = 22,
  direction = "up",
  ...rest
}: RevealProps) {
  const offset =
    direction === "up"
      ? { y: distance, x: 0 }
      : direction === "down"
      ? { y: -distance, x: 0 }
      : direction === "left"
      ? { x: distance, y: 0 }
      : direction === "right"
      ? { x: -distance, y: 0 }
      : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({
  children,
  className = "",
  stagger = 0.05,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.04 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const staggerItemVariant = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.52, ease: LUXURY_EASE },
  },
};

export function FullBleedAnimatedBackdrop({
  image,
  alt,
  overlayClass = "bg-gradient-to-b from-[#FAF3E3]/82 via-[#FAF3E3]/72 to-[#FAF3E3]/90",
}: {
  image: string;
  alt: string;
  overlayClass?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-11%", "11%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.03, 1.09]);

  return (
    <div
      ref={ref}
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        style={reducedMotion ? undefined : { y, scale }}
        className="absolute -inset-12 will-change-transform"
      >
        <motion.div
          animate={
            reducedMotion
              ? undefined
              : {
                  scale: [1.02, 1.07, 1.02],
                  x: ["-0.8%", "0.8%", "-0.8%"],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="w-full h-full will-change-transform"
        >
          <img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </motion.div>
      <div className={`absolute inset-0 ${overlayClass}`} />
    </div>
  );
}

export function SpotlightTiltCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden transition-colors duration-200 ${className}`}
    >
      {children}
    </div>
  );
}

export function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 1.15,
      ease: LUXURY_EASE,
      onUpdate: (latest) => setValue(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function OrnamentalRibbonHeader({
  title,
  theme = "aalam",
}: {
  title: string;
  theme?: "aalam" | "coco-bliss";
}) {
  const isCoco = theme === "coco-bliss";
  return (
    <div className="inline-flex items-center gap-3">
      <span
        aria-hidden="true"
        className={`h-px w-6 ${isCoco ? "bg-[#295A36]" : "bg-[#7A1818]"}`}
      />
      <span
        className={`text-[11px] uppercase tracking-[0.18em] font-semibold ${
          isCoco ? "text-[#295A36]" : "text-[#7A1818]"
        }`}
      >
        {title}
      </span>
    </div>
  );
}

export function EditorialMarquee({
  items,
  bgClass = "bg-[#1E1A17] text-[#FAF6EE] border-y border-[#C79A3B]/25",
}: {
  items: string[];
  bgClass?: string;
}) {
  return (
    <div className={`py-3.5 px-4 sm:px-6 lg:px-8 ${bgClass}`}>
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center md:justify-between gap-x-6 gap-y-2 text-[11px] font-medium tracking-[0.14em] uppercase">
        {items.map((label, idx) => (
          <React.Fragment key={label}>
            <span>{label}</span>
            {idx < items.length - 1 && (
              <span
                aria-hidden="true"
                className="hidden md:inline-block h-3 w-px bg-current opacity-25"
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
