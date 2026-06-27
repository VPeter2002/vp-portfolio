"use client";

import { motion } from "framer-motion";

const stack = [
  "Next.js", "React", "TypeScript", "Tailwind CSS",
  "Framer Motion", "Node.js", "PostgreSQL", "Prisma",
  "Figma", "Vercel", "Stripe", "Sanity",
];

export default function About() {
  return (
    <section id="about" className="py-32 relative">
      <div
        aria-hidden
        className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-violet-600/6 blur-[80px]"
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: avatar + stack */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative w-48 h-48 mx-auto lg:mx-0">
              <div className="w-full h-full rounded-3xl bg-gradient-to-br from-violet-600/30 to-blue-600/30 border border-white/10 flex items-center justify-center">
                <span className="text-6xl font-bold gradient-text">VP</span>
              </div>
              <div className="absolute -bottom-3 -right-3 glass rounded-xl px-3 py-2 border border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs text-white/60">Elérhető projektekre</span>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <div className="text-xs text-white/30 uppercase tracking-widest mb-4">Tech stack</div>
              <div className="flex flex-wrap gap-2">
                {stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs text-white/50 glass rounded-lg border border-white/[0.06] hover:text-white/80 hover:border-white/[0.12] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: bio */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="text-xs text-violet-400 font-medium tracking-widest uppercase mb-4">
              Rólam
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-6">
              Szia, én vagyok{" "}
              <span className="gradient-text">Veszprémi Péter</span>
            </h2>
            <div className="space-y-4 text-white/60 leading-relaxed">
              <p>
                Full-stack fejlesztő és UI designer vagyok, 5+ év tapasztalattal
                olyan digitális termékek létrehozásában, amelyeket az emberek
                tényleg szeretnek használni. Magyarországon élek, globálisan dolgozom.
              </p>
              <p>
                A design és a fejlesztés metszéspontjára specializálódtam — ahol a
                pixel-pontos felületek találkoznak az éles kódolással. Munkáim
                kiterjednek SaaS dashboardokra, marketing oldalakra, webáruházakra
                és mindenre, ami közé esik.
              </p>
              <p>
                Amikor nem fejlesztek, design rendszereket tanulmányozok, követem
                a webteljesítmény újdonságait, vagy open-source eszközökhöz
                járulok hozzá.
              </p>
            </div>

            <div className="mt-8 flex gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-sm font-medium hover:bg-white/90 transition-colors"
              >
                Dolgozzunk együtt
              </a>
              <a
                href="mailto:peter.veszpremi2002@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass glass-hover text-white/70 hover:text-white text-sm font-medium transition-all"
              >
                Email küldése
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
