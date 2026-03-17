"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PRICING } from "@/lib/constants";

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

export const PricingSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="bg-surface px-6 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2
            id="pricing-title"
            className="text-3xl font-bold text-text-primary md:text-4xl"
          >
            {PRICING.sectionTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-text-secondary">
            {PRICING.sectionSubtitle}
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 items-start gap-8 md:grid-cols-3">
          {PRICING.plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              className={`relative rounded-2xl border-2 p-8 ${
                plan.highlighted
                  ? "border-primary bg-primary/5 shadow-xl"
                  : "border-primary/10 bg-surface shadow-sm"
              }`}
              variants={shouldReduceMotion ? undefined : cardVariants}
              initial={shouldReduceMotion ? undefined : "hidden"}
              whileInView={shouldReduceMotion ? undefined : "visible"}
              viewport={{ once: true, margin: "-50px" }}
              custom={i}
              role="article"
              aria-label={`${plan.name}プラン`}
            >
              {/* バッジ */}
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-sm font-bold text-surface">
                  {plan.badge}
                </span>
              )}

              <h3 className="text-xl font-bold text-text-primary">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                {plan.description}
              </p>

              {/* 価格 */}
              <div className="mt-6">
                {plan.unit ? (
                  <>
                    <span className="text-sm text-text-secondary">¥</span>
                    <span className="text-4xl font-extrabold text-text-primary">
                      {plan.price}
                    </span>
                    <span className="ml-1 text-sm text-text-secondary">
                      / {plan.unit}
                    </span>
                  </>
                ) : (
                  <span className="text-2xl font-bold text-text-primary">
                    {plan.price}
                  </span>
                )}
              </div>

              {/* 機能リスト */}
              <ul className="mt-8 space-y-3" role="list">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-text-secondary"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTAボタン */}
              <a
                href="#"
                className={`mt-8 block w-full rounded-full py-3 text-center font-semibold transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  plan.highlighted
                    ? "bg-primary text-surface shadow-lg focus:ring-primary"
                    : "border-2 border-primary text-primary hover:bg-primary/5 focus:ring-primary"
                }`}
                role="button"
                aria-label={`${plan.name}プランで${plan.cta}`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
