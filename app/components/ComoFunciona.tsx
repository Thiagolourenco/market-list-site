"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  {
    step: 1,
    title: "Crie sua lista",
    description: "Adicione itens por categoria (produce, laticínios, etc.) ou importe do plano semanal.",
  },
  {
    step: 2,
    title: "Gere o plano",
    description: "A IA sugere refeições para a semana com base nas suas preferências e no que você tem em casa.",
  },
  {
    step: 3,
    title: "Cozinhe e aproveite",
    description: "Siga o passo a passo das receitas, com timer e dicas do chef IA. Marque o que já cozinhou.",
  },
];

export function ComoFunciona() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="como-funciona" ref={ref} className="py-20 px-4 sm:px-6 bg-[var(--color-bg)]">
      <div className="mx-auto max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] text-center mb-4"
        >
          Como funciona
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-[var(--color-text-muted)] text-center mb-14"
        >
          Três passos para organizar compras e refeições
        </motion.p>

        <div className="space-y-8 sm:space-y-0 sm:grid sm:grid-cols-3 sm:gap-8">
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.12 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-xl font-bold mb-4">
                {item.step}
              </div>
              {i < steps.length - 1 && (
                <div className="hidden sm:block absolute top-7 left-[60%] w-full h-0.5 bg-[var(--color-border)]" />
              )}
              <h3 className="text-lg font-semibold text-[var(--color-text)] mb-2">{item.title}</h3>
              <p className="text-[var(--color-text-muted)] text-sm max-w-xs">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
