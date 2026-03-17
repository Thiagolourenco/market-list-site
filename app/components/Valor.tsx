"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function Valor() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 bg-[var(--color-bg)]">
      <div className="mx-auto max-w-3xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-xl sm:text-2xl font-semibold text-[var(--color-text)]"
        >
          Organize compras e refeições em um só lugar
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 text-[var(--color-text-muted)]"
        >
          Menos tempo no mercado, mais tempo para o que importa. Listas inteligentes, plano semanal com IA e receitas que cabem no seu dia a dia.
        </motion.p>
      </div>
    </section>
  );
}
