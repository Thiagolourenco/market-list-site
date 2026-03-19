"use client";

import Image from "next/image";

const storeLinks = [
  { label: "App Store", href: "#" },
  { label: "Google Play", href: "#" },
];

const legalLinks = [
  { label: "Termos de Uso", href: "/terms" },
  { label: "Política de Privacidade", href: "/privacy" },
  { label: "Contato", href: "mailto:contato@listbymarket.app" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--color-text)] text-white py-14 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="flex items-center gap-2 font-bold">
            <div className="relative h-9 w-9 overflow-hidden rounded-xl">
              <Image
                src="/images/icon-market-list.png"
                alt="ListByMarket"
                fill
                sizes="36px"
                className="object-cover"
                priority
              />
            </div>
            ListByMarket
          </div>
          <div className="flex flex-wrap gap-6">
            {legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/80 hover:text-white transition-colors text-sm"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-white/20 flex flex-col sm:flex-row gap-4 sm:gap-6">
          <a
            href="#baixar"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-white text-sm font-semibold hover:bg-[var(--color-primary-light)] transition-colors w-fit"
          >
            Baixar na App Store
          </a>
          <a
            href="#baixar"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-5 py-2.5 text-white text-sm font-semibold hover:bg-white/10 transition-colors w-fit"
          >
            Disponível no Google Play
          </a>
        </div>
        <p className="mt-8 text-white/60 text-xs">
          © {new Date().getFullYear()} ListByMarket. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
