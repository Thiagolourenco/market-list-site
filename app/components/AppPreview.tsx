"use client";

import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";

const slides = [
  { id: 1, alt: "Dashboard do app com listas e plano semanal", path: "/images/app-dashboard.png" },
  { id: 2, alt: "Nova lista de compras", path: "/images/app-create.png" },
  { id: 3, alt: "Plano semanal com refeições", path: "/images/app-weekly.png" },
  { id: 4, alt: "Detalhe de receita com modo de cozinha", path: "/images/app-recipe.png" },
  { id: 5, alt: "Passo a passo da receita", path: "/images/app-step.png" },
];

function AppSlide({ path, alt }: { path: string; alt: string }) {
  return (
    <div className="relative w-full aspect-[9/19] max-h-[520px] rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-surface-soft)]">
      <Image
        src={path}
        alt={alt}
        fill
        sizes="280px"
        className="object-contain"
        priority={false}
      />
    </div>
  );
}

const AUTO_PLAY_INTERVAL_MS = 4000;

export function AppPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [index, setIndex] = useState(0);
  const current = slides[index];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, AUTO_PLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={ref} className="py-20 px-4 sm:px-6 bg-[var(--color-surface)]">
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] text-center mb-4"
        >
          Conheça o app
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-[var(--color-text-muted)] text-center mb-12"
        >
          Listas, plano semanal e receitas na palma da mão
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-col items-center"
        >
          <div className="w-full max-w-[280px] mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <AppSlide path={current.path} alt={current.alt} />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex gap-2 mt-6">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all min-w-[8px] ${
                  i === index
                    ? "w-8 bg-[var(--color-primary)]"
                    : "w-2 bg-[var(--color-border)] hover:bg-[var(--color-text-tertiary)]"
                }`}
                aria-label={`Ver imagem ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
