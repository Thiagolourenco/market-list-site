"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function PrecoCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="baixar" ref={ref} className="py-20 px-4 sm:px-6 bg-[var(--color-accent)]/50">
      <div className="mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="inline-block rounded-full bg-[var(--color-highlight)]/20 text-[var(--color-text)] font-semibold px-4 py-1.5 text-sm mb-6"
        >
          Começar agora grátis
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] mb-2"
        >
          Comece hoje e transforme sua rotina na cozinha
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="text-[var(--color-text-muted)] mb-2"
        >
          Após o período de teste, R$ 9,90/mês.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.16 }}
          className="text-sm text-[var(--color-text-muted)] mb-10"
        >
          Plano anual com até 41% de economia.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-4 text-white font-semibold hover:bg-[var(--color-primary-light)] transition-colors min-h-[44px]"
          >
            Baixar agora
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[var(--color-text)] px-6 py-4 text-[var(--color-text)] font-semibold hover:bg-[var(--color-surface-soft)] transition-colors min-h-[44px]"
          >
            Baixar agora
            <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden>
              <path fill="currentColor" d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
            </svg>
          </a>
        </motion.div>
        <p className="mt-6 text-xs text-[var(--color-text-tertiary)]">
          Links para App Store e Google Play serão atualizados quando o app estiver publicado.
        </p>
      </div>
    </section>
  );
}
