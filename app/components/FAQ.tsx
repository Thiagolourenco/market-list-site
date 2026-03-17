"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "Como funciona o plano semanal?",
    a: "O plano semanal usa IA para sugerir refeições com base nas suas preferências alimentares, restrições e no que você já tem em casa. Você pode aceitar, trocar ou editar as sugestões e a lista de compras é gerada automaticamente.",
  },
  {
    q: "Posso usar o app offline?",
    a: "As listas e receitas já visualizadas ficam disponíveis offline. Para gerar novo plano semanal ou buscar receitas, é necessário conexão com a internet.",
  },
  {
    q: "Quais dispositivos são suportados?",
    a: "O ListByMarket está disponível para iPhone (iOS) e Android. Você pode acessar de um único login em ambos os aparelhos.",
  },
  {
    q: "Como cancelo a assinatura?",
    a: "O cancelamento é feito pelas configurações da sua conta na App Store ou no Google Play, conforme o dispositivo. Você continua com acesso até o fim do período já pago.",
  },
  {
    q: "Meus dados são seguros?",
    a: "Sim. Tratamos seus dados com cuidado e em conformidade com a nossa Política de Privacidade. Não vendemos seus dados a terceiros.",
  },
];

export function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" ref={ref} className="py-20 px-4 sm:px-6 bg-[var(--color-bg)]">
      <div className="mx-auto max-w-2xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] text-center mb-4"
        >
          Perguntas frequentes
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-[var(--color-text-muted)] text-center mb-12"
        >
          Dúvidas comuns sobre o ListByMarket
        </motion.p>

        <div className="space-y-2">
          {faqs.map((item, i) => (
            <motion.div
              key={item.q}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.05 + i * 0.05 }}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-medium text-[var(--color-text)] hover:bg-[var(--color-surface-soft)] transition-colors min-h-[44px]"
                aria-expanded={openIndex === i}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
              >
                {item.q}
                <span
                  className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-[var(--color-primary)] transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </span>
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    id={`faq-answer-${i}`}
                    role="region"
                    aria-labelledby={`faq-question-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-4 pt-0 text-[var(--color-text-muted)] text-sm leading-relaxed border-t border-[var(--color-border-soft)] pt-4">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
