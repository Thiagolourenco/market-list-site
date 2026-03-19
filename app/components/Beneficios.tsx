"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const benefits = [
  {
    title: "Planejamento automático",
    description:
      "Gere um plano semanal completo com base no que você já comprou",
    icon: <span className="text-2xl">🧠</span>,
  },
  {
    title: "Lista inteligente",
    description:
      "Organize suas compras por categoria e nunca esqueça nada",
    icon: <span className="text-2xl">🛒</span>,
  },
  {
    title: "Receitas passo a passo",
    description:
      "Cozinhe com segurança usando instruções simples e timer integrado",
    icon: <span className="text-2xl">🍳</span>,
  },
  {
    title: "Receita por foto",
    description:
      "Tire uma foto dos ingredientes e descubra o que cozinhar na hora",
    icon: <span className="text-2xl">📸</span>,
  },
];

export function Beneficios() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="beneficios" ref={ref} className="py-20 px-4 sm:px-6 bg-[var(--color-surface)]">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] text-center mb-4"
        >
          Menos estresse, mais controle
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-[var(--color-text-muted)] text-center max-w-2xl mx-auto mb-8"
        >
          Economize tempo, pare de decidir o que cozinhar e reduza desperdício.
        </motion.p>

        <ul className="max-w-2xl mx-auto mb-14 grid sm:grid-cols-2 gap-4 text-[var(--color-text-muted)]">
          <li className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" aria-hidden />
            Economize tempo todos os dias
          </li>
          <li className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" aria-hidden />
            Pare de decidir o que cozinhar
          </li>
          <li className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" aria-hidden />
            Reduza desperdício de comida
          </li>
          <li className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-primary)]" aria-hidden />
            Tenha mais organização na rotina
          </li>
        </ul>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
              className="rounded-2xl bg-[var(--color-bg)] p-6 border border-[var(--color-border)] hover:border-[var(--color-primary)]/30 hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-xl bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-[var(--color-text)] mb-2">{item.title}</h3>
              <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
