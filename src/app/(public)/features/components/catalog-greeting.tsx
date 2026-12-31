"use client";

import { useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SendHorizontal, Building2 } from "lucide-react";
import Image from "next/image";


const CHOICES = [
  { label: "Rent", value: "rent" },
  { label: "Buy", value: "sale" },
  { label: "Pre-selling", value: "preselling" },
  { label: "I'll find it myself", value: "all" },
];

type Props = {
  agentName: string;
  agentImage?: string | null;
  places: { type: string; city: string | null }[];
};


export function CatalogGreeting({ agentName, agentImage }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const [text, setText] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!text.trim()) return;

    router.push(
      `${pathname}?${new URLSearchParams({ q: text.trim() })}`
    );
  }

  function handleChoice(value: string) {
    router.push(
      `${pathname}?${new URLSearchParams({ purpose: value })}`
    );
  }

  return (
    <main className="flex min-h-dvh flex-col bg-[#f7f6f0] text-[#172b29]">

      {/* PALINVEST HEADER */}
      <header className="flex h-19 shrink-0 items-center justify-between border-b border-[#e8e6dc] bg-[#fbfaf6] px-6 md:px-12">

        <div className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-xl bg-[#102f2b] text-white">
            <Building2 className="size-5" />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-[0.12em]">
              PALINVEST
            </h1>
            <p className="text-[10px] tracking-[0.16em] text-[#898c83]">
              REAL ESTATE
            </p>
          </div>
        </div>

        <div className="text-xs text-[#898c83]">
          Your property journey starts here.
        </div>

      </header>

      {/* CHAT AREA */}
      <section className="flex flex-1 items-center justify-center p-3 md:p-8">

        <div className="flex h-[min(760px,calc(100dvh-120px))] w-full max-w-212.5 flex-col overflow-hidden rounded-2xl border border-[#e8e6dc] bg-[#fffefa] shadow-[0_8px_40px_rgba(30,40,30,0.05)]">

          {/* CONVERSATION HEADER */}
          <header className="flex shrink-0 items-center gap-3 border-b border-[#eeece4] px-5 py-4">

            {agentImage ? (
              <Image
                src={agentImage}
                alt={agentName}
                width={48}
                height={48}
                unoptimized
                className="size-12 rounded-full object-cover"
              />
            ) : (
              <div className="grid size-12 place-items-center rounded-full bg-[#173d37] text-lg font-semibold text-white">
                {agentName.charAt(0).toUpperCase()}
              </div>
            )}

            <div className="min-w-0">
              <h2 className="font-semibold text-[#18332e]">
                {agentName}
              </h2>

              <p className="text-xs text-[#92958c]">
                Real Estate Agent
              </p>
            </div>

          </header>

          {/* MESSAGES */}
          <div className="flex-1 overflow-y-auto px-5 py-6 md:px-8">

            {/* Agent message */}
            <div className="flex max-w-[85%] items-end gap-2">

              {agentImage ? (
                <Image
                  src={agentImage}
                  alt=""
                  width={32}
                  height={32}
                  unoptimized
                  className="size-8 shrink-0 rounded-full object-cover"
                />
              ) : (
                <div className="grid size-8 shrink-0 place-items-center rounded-full bg-[#173d37] text-xs text-white">
                  {agentName.charAt(0).toUpperCase()}
                </div>
              )}

              <div>
                <p className="mb-1 ml-1 text-[11px] text-[#92958c]">
                  {agentName}
                </p>

                <div className="rounded-2xl rounded-bl-sm bg-[#f0f0e9] px-4 py-3 text-[15px] leading-relaxed text-[#263a35]">
                  Good morning! Welcome to PalInvest. What kind of property are you looking for today?
                </div>
              </div>

            </div>

            {/* Quick replies */}
            <div className="ml-10 mt-4 flex flex-wrap gap-2">

              {CHOICES.map((choice) => (
                <button
                  key={choice.value}
                  type="button"
                  onClick={() => handleChoice(choice.value)}
                  className="rounded-full border border-[#deded2] bg-white px-4 py-2.5 text-sm font-medium text-[#344640] transition hover:border-[#173d37] hover:bg-[#173d37] hover:text-white"
                >
                  {choice.label}
                </button>
              ))}

            </div>

          </div>

          {/* MESSAGE COMPOSER */}
          <footer className="shrink-0 border-t border-[#eeece4] bg-[#fffefa] p-4 md:px-6">

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-3"
            >

              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={120}
                aria-label="Your message"
                placeholder="Write a message..."
                className="h-12 min-w-0 flex-1 rounded-full border border-[#e6e5dc] bg-[#faf9f5] px-5 text-sm outline-none transition placeholder:text-[#a3a49c] focus:border-[#173d37]"
              />

              <button
                type="submit"
                disabled={!text.trim()}
                aria-label="Send message"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-[#123a34] text-white transition hover:bg-[#20554b] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <SendHorizontal className="size-5" />
              </button>

            </form>

            <p className="mt-3 text-center text-[10px] text-[#aaa99f]">
              PALINVEST · Real Estate Conversations
            </p>

          </footer>

        </div>

      </section>

    </main>
  );
}