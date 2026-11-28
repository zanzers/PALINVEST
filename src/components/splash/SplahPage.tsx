"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type SplashPageProps = {
  onComplete: () => void;
};

const initialText = "PALAWAN INVESTMENT";
const finalText = "PALINVEST";


export default function SplashPage({ onComplete }: SplashPageProps) {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const animationTimer = setTimeout(() => {
      setCompact(true);
    }, 2500);

 
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 4500);

    return () => {
      clearTimeout(animationTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-(--midnight) text-(--softWhite)">
      <div className="flex w-full max-w-full items-center justify-center gap-[clamp(0.2rem,1vw,0.75rem)] overflow-hidden px-4">

        <AnimatePresence mode="popLayout">
          {(compact ? finalText : initialText).split("").map((char, index) => (
            <motion.span
              key={`${char}-${index}`}
              layout
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{
                opacity: 0,
                width: 0,
                scaleX: 0,
                filter: "blur(6px)",
              }}
              transition={{
                duration: 0.45,
                delay: compact ? index * 0.08 : 0,
                ease: "easeInOut",
                layout: { duration: 0.5 },
              }}
              className={`inline-block whitespace-pre text-[clamp(1.4rem,4vw,1.5rem)] font-bold ${getLetterColor(char)}`}>
              {char}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </main>
  );
}



const getLetterColor = (char: string) => {

    if(char === "I") return "text-(--sunset)";

    return "text-(--softWhite)";
}