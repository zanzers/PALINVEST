import { Orbitron } from "next/font/google";
import { cn } from "@/lib/utils";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const wordmarkText = "PALINVEST";

const wordmarkRow =
  "flex items-center gap-1";

const letterClass = cn( orbitron.className, "inline-block whitespace-pre", "text-[clamp(0.9rem,2vw,0.8rem)] font-black");
 
type Tone = "white" | "black";

const toneColor: Record<Tone, string> = {
  white: "text-(--softWhite)",
  black: "text-black",
};

const letterColor = (char: string, tone: Tone) =>
  char === "I" ? "text-(--sunset)" : toneColor[tone];

type WordmarkProps = {
  tone?: Tone;
  className?: string;
};

export function Wordmark({ tone = "white", className }: WordmarkProps) {
  return (
    <span
      role="img"
      aria-label="PALINVEST"
      className={cn(wordmarkRow, className)}
    >
      {wordmarkText.split("").map((char, index) => (
        <span
          key={`${char}-${index}`}
          aria-hidden="true"
          className={cn(letterClass, letterColor(char, tone))}
        >
          {char}
        </span>
      ))}
    </span>
  );
}