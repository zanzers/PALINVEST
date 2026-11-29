"use client";

import { useCallback, useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

import SplashPage from "@/components/splash/SplahPage";
import { Wordmark } from "../brand/Wordmark";

type Props = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: Props) {
  const [showAuth, setShowAuth] = useState(false);

  const handleSplashComplete = useCallback(() => {
    setShowAuth(true);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* Authentication Layout */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showAuth ? 1 : 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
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
              <Wordmark />

              <div className="max-w-md text-primary-foreground">
                <p className="font-display text-xl leading-tight xl:text-4xl">
                  Rentals, resale and new developments, organised, polished
                  and ready to share.
                </p>
              </div>
            </div>
          </aside>

          <main className="flex min-h-screen flex-col px-5 py-8 sm:px-10">
            
            <div className="lg:hidden">
              <Wordmark tone="black" />
            </div>

            <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-start pt-34 pb-6 lg:justify-center lg:py-10">
              <div className="text-center">
                <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                  {title}
                </h1>

                <p className="mt-2 text-xs text-muted-foreground">
                  {subtitle}
                </p>
              </div>

              <div className="mt-6 lg:mt-8">{children}</div>

              {footer && (
                <div className="mt-6 text-center text-sm text-muted-foreground lg:mt-8">
                  {footer}
                </div>
              )}
            </div>

            <p className="text-center text-xs text-muted-foreground">
              © {new Date().getFullYear()} Palawan Homes · Agent Portal
            </p>
          </main>

        </div>
      </motion.div>


      <AnimatePresence>
        {!showAuth && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50"
          >
            <SplashPage onComplete={handleSplashComplete} />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}


