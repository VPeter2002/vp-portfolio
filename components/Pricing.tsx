"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Alap",
    monthly: 149,
    yearly: 119,
    description: "Szilárd webes jelenlét egyéni vállalkozóknak és kisvállalkozásoknak.",
    features: [
      "Legfeljebb 5 aloldal",
      "Mobilbarát dizájn",
      "Kapcsolatfelvételi űrlap",
      "Alapszintű SEO beállítás",
      "1 havi frissítés",
      "48 órás támogatás",
    ],
    cta: "Kezdjük el",
    highlighted: false,
  },
  {
    name: "Pro",
    monthly: 349,
    yearly: 279,
    description: "Teljes körű weboldal menedzsment növekvő vállalkozásoknak.",
    features: [
      "Legfeljebb 15 aloldal",
      "Egyedi animációk",
      "CMS integráció",
      "Haladó SEO & analitika",
      "Korlátlan havi frissítés",
      "Prioritásos támogatás (12h)",
      "A/B tesztelés beállítása",
    ],
    cta: "Pro csomag választása",
    highlighted: true,
  },
  {
    name: "Ügynökség",
    monthly: 799,
    yearly: 649,
    description: "White-label partnerség ügynökségeknek és gyorsan növekvő márkáknak.",
    features: [
      "Korlátlan aloldal",
      "Egyedi webalkalmazás funkciók",
      "White-label riportok",
      "Dedikált Slack csatorna",
      "Heti stratégiai egyeztetés",
      "4 órás támogatás",
      "Több oldal kezelése",
    ],
    cta: "Írj nekem",
    highlighted: false,
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-32 relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[600px] h-[400px] rounded-full bg-violet-600/8 blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="text-xs text-violet-400 font-medium tracking-widest uppercase mb-4">
            Árazás
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Egyszerű,{" "}
            <span className="gradient-text">átlátható</span> árak
          </h2>
          <p className="text-white/50 max-w-lg mx-auto mb-8">
            WaaS előfizetések — minden benne van. Rejtett díjak és meglepő
            számlák nélkül.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 glass rounded-xl px-4 py-2">
            <span className={`text-sm ${!yearly ? "text-white" : "text-white/40"}`}>Havi</span>
            <button
              onClick={() => setYearly(!yearly)}
              className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${
                yearly ? "bg-violet-600" : "bg-white/10"
              }`}
              aria-label="Éves számlázás váltása"
            >
              <span
                className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                  yearly ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
            <span className={`text-sm ${yearly ? "text-white" : "text-white/40"}`}>
              Éves
              <span className="ml-1.5 text-xs text-emerald-400">–20%</span>
            </span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`relative rounded-2xl p-6 transition-all duration-300 ${
                plan.highlighted
                  ? "bg-white/[0.07] border border-violet-500/30 shadow-lg shadow-violet-500/10"
                  : "glass"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-medium bg-violet-600 text-white">
                  Legnépszerűbb
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-semibold text-lg mb-1">
                  {plan.name}
                </h3>
                <p className="text-white/40 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">
                    €{yearly ? plan.yearly : plan.monthly}
                  </span>
                  <span className="text-white/40 text-sm">/hó</span>
                </div>
                {yearly && (
                  <div className="text-xs text-emerald-400 mt-1">
                    Éves számlázás
                  </div>
                )}
              </div>

              <a
                href="#contact"
                className={`w-full block text-center py-2.5 rounded-xl text-sm font-medium mb-6 transition-colors ${
                  plan.highlighted
                    ? "bg-white text-black hover:bg-white/90"
                    : "glass glass-hover text-white hover:text-white"
                }`}
              >
                {plan.cta}
              </a>

              <div className="space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2.5">
                    <svg
                      className="w-4 h-4 text-violet-400 mt-0.5 shrink-0"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M3 8l3 3 7-7"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-sm text-white/60">{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-white/30 text-sm mt-8"
        >
          Egyedi projektre van szükséged?{" "}
          <a href="#contact" className="text-white/60 hover:text-white transition-colors underline underline-offset-2">
            Beszéljük meg az árat.
          </a>
        </motion.p>
      </div>
    </section>
  );
}
