"use client";

import { motion } from "framer-motion";

const links = {
  Szolgáltatások: ["Webdesign", "Fejlesztés", "WaaS", "SaaS UI"],
  Kapcsolat: ["Email", "LinkedIn", "GitHub", "Twitter / X"],
};

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10"
        >
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">VP</span>
              </div>
              <span className="text-white font-semibold text-sm">
                Veszprémi Péter
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Prémium webfejlesztés és WaaS szolgáltatások ambiciózus
              márkáknak és alapítóknak.
            </p>
            <p className="text-white/20 text-xs mt-4">
              © {new Date().getFullYear()} Veszprémi Péter. Minden jog fenntartva.
            </p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-xs text-white/30 uppercase tracking-widest font-medium mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>
    </footer>
  );
}
