"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FINAL_CTA } from "@/lib/constants";

export const FinalCtaSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="最終CTA"
      className="bg-gradient-to-r from-primary to-primary-dark px-6 py-20 md:py-28"
    >
      <motion.div
        className="mx-auto max-w-3xl text-center"
        initial={shouldReduceMotion ? undefined : { opacity: 0, y: 30 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={shouldReduceMotion ? undefined : { duration: 0.6, ease: "easeOut" as const }}
      >
        <h2 className="text-3xl font-bold text-surface md:text-4xl">
          {FINAL_CTA.title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-surface/80">
          {FINAL_CTA.subtitle}
        </p>

        <div className="mt-10">
          <a
            href="#"
            className="inline-flex items-center rounded-full bg-accent px-10 py-4 text-lg font-semibold text-text-primary shadow-lg transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            role="button"
            aria-label={FINAL_CTA.cta}
          >
            {FINAL_CTA.cta}
          </a>
          <p className="mt-4 text-sm text-surface/60">{FINAL_CTA.ctaSub}</p>
        </div>
      </motion.div>
    </section>
  );
};
