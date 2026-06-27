"use client";

import { motion } from "framer-motion";

const services = [
  {
    icon: "✦",
    title: "Webdesign",
    description:
      "Pixel-pontos felületek, amelyek egyensúlyt teremtenek az esztétika és a konverzió között. Sötét témás, mobilbarát, márkahű.",
    tags: ["UI/UX", "Figma", "Design Rendszerek"],
    accent: "from-violet-500/20 to-violet-500/0",
  },
  {
    icon: "⬡",
    title: "Full-Stack Fejlesztés",
    description:
      "Éles környezetbe szánt webalkalmazások Next.js-sel, Reacttal és modern API-okkal. Gyors, biztonságos és skálázható.",
    tags: ["Next.js", "TypeScript", "Adatbázisok"],
    accent: "from-blue-500/20 to-blue-500/0",
  },
  {
    icon: "◈",
    title: "WaaS — Weboldal mint Szolgáltatás",
    description:
      "A teljes webes jelenleted egy előfizetésként kezelve. Design, fejlesztés, hosting, karbantartás — egy havi díjért.",
    tags: ["Hosting", "Frissítések", "Támogatás"],
    accent: "from-emerald-500/20 to-emerald-500/0",
  },
  {
    icon: "◉",
    title: "SaaS Termék UI",
    description:
      "Dashboard felületek, onboarding folyamatok és termékoldalak korai fázisú SaaS cégeknek, amelyek enterprise-szintűnek akarnak tűnni.",
    tags: ["Dashboardok", "Onboarding", "Komponensek"],
    accent: "from-orange-500/20 to-orange-500/0",
  },
  {
    icon: "⬥",
    title: "Teljesítmény Optimalizálás",
    description:
      "Core Web Vitals, Lighthouse pontszámok, bundle elemzés. Változtasd a meglévő oldalad lassúból villámgyorssá.",
    tags: ["Core Web Vitals", "SEO", "Analitika"],
    accent: "from-pink-500/20 to-pink-500/0",
  },
  {
    icon: "◫",
    title: "Márkaidentitás",
    description:
      "Logó, színpaletta, tipográfia és mozgás — egy teljes vizuális rendszer, amely prémiumot sugároz, mielőtt egyetlen szót elolvasnál.",
    tags: ["Logó", "Tipográfia", "Mozgás"],
    accent: "from-cyan-500/20 to-cyan-500/0",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <div className="text-xs text-violet-400 font-medium tracking-widest uppercase mb-4">
            Amit csinálok
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight max-w-xl">
            Szolgáltatások{" "}
            <span className="gradient-text">modern márkáknak</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="group relative p-6 rounded-2xl glass glass-hover transition-all duration-300 cursor-default overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10">
                <span className="text-2xl text-white/30 group-hover:text-white/60 transition-colors mb-4 block">
                  {service.icon}
                </span>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {service.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs text-white/40 bg-white/[0.05] rounded-md border border-white/[0.06]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
