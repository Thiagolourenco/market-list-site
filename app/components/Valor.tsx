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
          Tudo o que você precisa em um só lugar
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-4 text-[var(--color-text-muted)]"
        >
          Você vai ao mercado, compra tudo… mas na hora de cozinhar, não sabe o que fazer. Resultado:
          tempo perdido, estresse e desperdício. O ListByMarket conecta sua lista de compras com um
          plano semanal inteligente e receitas prontas para o dia a dia.
        </motion.p>
      </div>
    </section>
  );
}
