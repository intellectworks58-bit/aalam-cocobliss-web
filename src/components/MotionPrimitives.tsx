"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollProgressBar({
  colorClass = "from-[#7A1818] via-[#C79A3B] to-[#243C28]",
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
      className={`fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r ${colorClass}`}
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
  glowColor = "rgba(199, 154, 59, 0.24)",
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  const background = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${glowColor}, transparent 75%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: LUXURY_EASE }}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
        style={{ background, opacity: hovered ? 1 : 0 }}
      />
      {children}
    </motion.div>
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
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: LUXURY_EASE }}
      className="inline-flex items-center gap-3 px-6 py-2 rounded-full shadow-md border border-[#D4AF37]/65 text-white"
      style={{
        background: isCoco
          ? "linear-gradient(135deg, #295A36 0%, #1F4429 100%)"
          : "linear-gradient(135deg, #8B1E1E 0%, #681111 100%)",
      }}
    >
      <span className="text-[#E6C46D] text-xs select-none" aria-hidden="true">
        ✦
      </span>
      <span className="font-display text-sm sm:text-base font-bold tracking-wide">
        {title}
      </span>
      <span className="text-[#E6C46D] text-xs select-none" aria-hidden="true">
        ✦
      </span>
    </motion.div>
  );
}

export function EditorialMarquee({
  items,
  bgClass = "bg-[#7A1818] text-[#FAF3E3] border-y border-[#C79A3B]/45",
}: {
  items: string[];
  bgClass?: string;
}) {
  const repeated = [...items, ...items, ...items];
  return (
    <div className={`overflow-hidden py-3 select-none ${bgClass}`}>
      <motion.div
        className="flex whitespace-nowrap gap-8 w-max"
        animate={{ x: ["0%", "-33.333%"] }}
        transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
      >
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-8 text-[11px] sm:text-xs font-semibold tracking-[0.2em]"
          >
            <span>{label}</span>
            <span className="text-[#E6C46D] text-[10px]">✦</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
