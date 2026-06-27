"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "NovaSaaS Dashboard",
    category: "SaaS UI",
    description:
      "Teljes körű termék dashboard egy B2B analitikai SaaS cég számára. Valós idejű grafikonok, multi-tenant architektúra, sötét témás.",
    tech: ["Next.js", "TypeScript", "Recharts"],
    color: "from-violet-600 to-blue-600",
    year: "2025",
  },
  {
    title: "Lumina Ügynökségi Oldal",
    category: "WaaS",
    description:
      "Prémium marketing ügynökségi weboldal scroll-vezérelt animációkkal, CMS integrációval és 100ms alatti betöltési időkkel.",
    tech: ["Next.js", "Framer Motion", "Sanity"],
    color: "from-emerald-600 to-cyan-600",
    year: "2025",
  },
  {
    title: "Arctos Webáruház",
    category: "E-kereskedelem",
    description:
      "Magas konverziójú termékoldalak és pénztárfolyamat egy DTC kültéri felszerelések márkának.",
    tech: ["React", "Shopify", "Tailwind"],
    color: "from-orange-600 to-red-600",
    year: "2024",
  },
  {
    title: "Vault Pénzügyi App",
    category: "FinTech UI",
    description:
      "Személyes pénzügyi nyomkövető alkalmazás glassmorphism kártyákkal, portfólió grafikonokkal és intuitív onboardinggal.",
    tech: ["Next.js", "Prisma", "Stripe"],
    color: "from-blue-600 to-indigo-600",
    year: "2024",
  },
];

export default function Work() {
  return (
    <section id="work" className="py-32 relative">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-600/6 blur-[100px]"
      />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16"
        >
          <div>
            <div className="text-xs text-violet-400 font-medium tracking-widest uppercase mb-4">
              Válogatott munkák
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
              Projektek, amik{" "}
              <span className="gradient-text">élőbe kerültek</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="text-sm text-white/50 hover:text-white transition-colors shrink-0"
          >
            Projekt indítása →
          </a>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.01 }}
              className="group relative rounded-2xl overflow-hidden glass glass-hover transition-all duration-300 cursor-default"
            >
              <div className={`h-48 bg-gradient-to-br ${project.color} opacity-20 group-hover:opacity-30 transition-opacity duration-500 flex items-center justify-center`}>
                <div className="glass rounded-xl px-4 py-2">
                  <div className="text-xs text-white/60">{project.category}</div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-white font-semibold text-lg">
                    {project.title}
                  </h3>
                  <span className="text-xs text-white/30 mt-1">
                    {project.year}
                  </span>
                </div>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-xs text-white/40 bg-white/[0.05] rounded-md border border-white/[0.06]"
                    >
                      {t}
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
