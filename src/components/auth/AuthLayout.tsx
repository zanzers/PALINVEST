"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

import SplashPage from "@/components/splash/SplahPage";
import { Wordmark } from "../brand/Wordmark";
import { AuthTypeProps, Seen, Phase } from "@/types/GlobalTypes";

const SPLASH_KEY = "palinvest-splash-seen";




const subscribe = () => () => {};

const getSeen = (): Seen => {
  try {
    return sessionStorage.getItem(SPLASH_KEY) === "1" ? "seen" : "unseen";
  } catch {
    return "unseen";
  }
};

// On the server (and the first hydration pass) we can't know yet
const getServerSeen = (): Seen => "unknown";

export function AuthLayout({ title, subtitle, children, footer, splash = false }: AuthTypeProps) {

  const stored = useSyncExternalStore(subscribe, getSeen, getServerSeen);
  const [finished, setFinished] = useState(false);

  const phase: Phase =
    !splash || finished
      ? "done"
      : stored === "unknown"
        ? "checking"
        : stored === "seen"
          ? "done"
          : "splash";

  const handleSplashComplete = useCallback(() => {
    try {
      sessionStorage.setItem(SPLASH_KEY, "1");
    } catch {}
    setFinished(true);
  }, []);

  const showAuth = phase === "done";


  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* Authentication Layout */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: showAuth ? 1 : 0, y: showAuth ? 0 : 12 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen"
        style={{ pointerEvents: showAuth ? "auto" : "none" }}
      >
        <div className="grid min-h-screen bg-background lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">

          <aside className="relative hidden overflow-hidden lg:block">
            <Image
              src="/assets/image/palawan-auth.jpg"
              alt="Modern villa above a turquoise lagoon in Palawan"
              fill
              priority
              sizes="50vw"
              className="object-cover"
            />

            <div
              className="absolute inset-0"
              style={{ background: "var(--gradient-lagoon)" }}
            />

            <div className="relative flex h-full flex-col justify-between p-10 xl:p-14">
              {/* Top-left logo */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={showAuth ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              >
                <Wordmark />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={showAuth ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
                className="max-w-md text-primary-foreground">
                <p className="font-display text-sm leading-tight xl:text-xl">
                  Rentals, resale and new developments, organised, polished
                  and ready to share.
                </p>
              </motion.div>

            </div>
          </aside>

          <main className="flex min-h-screen flex-col px-5 py-8 sm:px-10">

            <motion.div
              className="lg:hidden"
              initial={{ opacity: 0, y: -12 }}
              animate={showAuth ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            >
              <Wordmark tone="black" />
            </motion.div>

            <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-start pt-34 pb-6 lg:justify-center lg:py-10">
              <div className="text-center">
                <motion.h1
                  initial={{ opacity: 0, y: 18 }}
                  animate={showAuth ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  transition={{ duration: 0.60, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
                  className="text-3xl font-semibold tracking-tight text-foreground"
                >
                  {title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={showAuth ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.32 }}
                  className="mt-2 text-xs text-muted-foreground"
                >
                  {subtitle}
                </motion.p>
              </div>

              <div className="mt-6 lg:mt-8">{showAuth ? children : null}</div>

              {footer && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={showAuth ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 1.2 }}
                  className="mt-6 text-center text-sm text-muted-foreground lg:mt-8"
                >
                  {footer}
                </motion.div>
              )}
            </div>

            <p className="text-center text-xs text-muted-foreground">
              © {new Date().getFullYear()} Palawan Homes · Agent Portal
            </p>
          </main>
        </div>
      </motion.div>

      {/* Splash (login only, once per session) */}
      <AnimatePresence>
        {phase !== "done" && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50"
          >
            {phase === "splash" ? (
              <SplashPage onComplete={handleSplashComplete} />
            ) : (
              <div className="min-h-screen bg-(--midnight)" />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}