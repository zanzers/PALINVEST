"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  LayoutGroup,
} from "motion/react";

type AnimationStyle = "mask" | "magnetic" | "scan" | "morph";

const letters = [
  { id: "P", initial: "P", final: "P", keep: true },
  { id: "A1", initial: "A", final: "", keep: false },
  { id: "L", initial: "L", final: "L", keep: true },
  { id: "A2", initial: "A", final: "", keep: false },
  { id: "W", initial: "W", final: "", keep: false },
  { id: "A3", initial: "A", final: "", keep: false },
  { id: "N", initial: "N", final: "", keep: false },
  { id: "space", initial: " ", final: "", keep: false },
  { id: "H", initial: "H", final: "H", keep: true },
  { id: "O", initial: "O", final: "o", keep: true },
  { id: "M", initial: "M", final: "m", keep: true },
  { id: "E", initial: "E", final: "e", keep: true },
  { id: "S", initial: "S", final: "s", keep: true },
];

const exitAnimations = {
  mask: {
    clipPath: "inset(0 0 100% 0)",
    opacity: 0,
    transition: { duration: 0.55, ease: "easeInOut" as const },
  },

  magnetic: {
    scale: 0,
    rotate: 180,
    filter: "blur(8px)",
    opacity: 0,
    transition: { duration: 0.55, ease: "backIn" as const },
  },

  scan: {
    clipPath: "inset(50% 50% 50% 50%)",
    opacity: 0,
    filter: "blur(5px)",
    transition: { duration: 0.5, ease: "easeInOut" as const },
  },

  morph: {
    scaleX: 0,
    scaleY: 0.2,
    opacity: 0,
    filter: "blur(4px)",
    transition: { duration: 0.45, ease: "easeInOut" as const },
  },
};

export default function LogoAnimation({
  style = "mask",
}: {
  style?: AnimationStyle;
}) {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCompact(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative flex items-center justify-center overflow-hidden">
      {/* Scan line */}
      {style === "scan" && compact && (
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "200%" }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="pointer-events-none absolute h-full w-1 bg-blue-500 shadow-[0_0_15px_5px_#2563eb]"
        />
      )}

      <LayoutGroup>
        <motion.div
          layout
          className="flex items-center justify-center whitespace-nowrap text-4xl font-bold tracking-widest text-[var(--soft-white)]"
        >
          <AnimatePresence initial={false}>
            {letters.map((letter, index) => {
              if (compact && !letter.keep) return null;

              return (
                <motion.span
                  key={letter.id}
                  layout
                  initial={false}
                  exit={{
                    ...exitAnimations[style],
                    transition: {
                      ...exitAnimations[style].transition,
                      delay: index * 0.045,
                    },
                  }}
                  transition={{
                    layout: {
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  className="inline-block"
                >
                  {compact ? letter.final : letter.initial}
                </motion.span>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </div>
  );
}