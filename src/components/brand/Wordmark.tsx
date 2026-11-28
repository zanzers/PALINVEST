import { Orbitron } from "next/font/google";

const orbitron = Orbitron({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

export const wordmarkRow = "flex items-center gap-[clamp(0.2rem,1vw,0.75rem)]";
export const letterClass = `${orbitron.className} inline-block whitespace-pre text-[clamp(1rem,5vw,1.5rem)] font-bold`;
export const letterColor = (char: string) => (char === "I" ? "text-(--sunset)" : "text-(--softWhite)");

export function logo() {
  return (
    <span className={wordmarkRow} aria-label="PALINVEST">
      {"PALINVEST".split("").map((char, i) => (
        <span key={i} aria-hidden className={`${letterClass} ${letterColor(char)}`}>
          {char}
        </span>
      ))}
    </span>
  );
}