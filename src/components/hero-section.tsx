"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HERO } from "@/lib/constants";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" as const },
  }),
};

export const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();
  return (
    <section
      aria-label="SmartFlow AI ヒーローセクション"
      className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-primary-deeper px-6 py-24 md:py-36"
    >
      {/* 背景の装飾 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.15),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-5xl text-center">
        <motion.h1
          className="text-4xl font-bold leading-tight tracking-tight text-surface md:text-6xl"
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial={shouldReduceMotion ? false : "hidden"}
          animate={shouldReduceMotion ? false : "visible"}
          custom={0}
        >
          {HERO.catchCopy}
        </motion.h1>

        <motion.p
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-surface/80 md:text-xl"
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial={shouldReduceMotion ? false : "hidden"}
          animate={shouldReduceMotion ? false : "visible"}
          custom={1}
        >
          {HERO.subCopy}
        </motion.p>

        {/* CTAボタン */}
        <motion.div
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial={shouldReduceMotion ? false : "hidden"}
          animate={shouldReduceMotion ? false : "visible"}
          custom={2}
        >
          <a
            href="#pricing"
            className="inline-flex items-center rounded-full bg-accent px-8 py-4 text-lg font-semibold text-text-primary shadow-lg transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            role="button"
            aria-label={HERO.cta}
          >
            {HERO.cta}
          </a>
          <a
            href="#features"
            className="inline-flex items-center rounded-full border-2 border-surface/30 px-8 py-4 text-lg font-semibold text-surface transition-colors hover:border-surface/60 hover:bg-surface/10 focus:outline-none focus:ring-2 focus:ring-surface focus:ring-offset-2"
            role="button"
            aria-label="機能を見る"
          >
            機能を見る
          </a>
        </motion.div>

        <motion.p
          className="mt-4 text-sm text-surface/60"
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial={shouldReduceMotion ? false : "hidden"}
          animate={shouldReduceMotion ? false : "visible"}
          custom={3}
        >
          {HERO.ctaSub}
        </motion.p>

        {/* 実績数値 */}
        <motion.div
          className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3"
          variants={shouldReduceMotion ? undefined : fadeUp}
          initial={shouldReduceMotion ? false : "hidden"}
          animate={shouldReduceMotion ? false : "visible"}
          custom={4}
        >
          {HERO.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-accent md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-surface/70">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
