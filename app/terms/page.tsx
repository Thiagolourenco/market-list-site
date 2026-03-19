import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export const metadata: Metadata = {
  title: "Termos de Serviço – MarketList",
  description:
    "Termos de Serviço do MarketList. Condições de uso do aplicativo e dos serviços.",
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <article className="mx-auto max-w-3xl">
          <div className="mb-8">
            <Link
              href="/"
              className="text-sm text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
            >
              ← Voltar ao início
            </Link>
          </div>

          <header className="mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-[var(--color-text)] mb-2">
              Termos de Serviço – MarketList
            </h1>
            <p className="text-[var(--color-text-muted)] text-sm">
              Última atualização: Março de 2026
            </p>
          </header>

          <div className="prose prose-lg max-w-none text-[var(--color-text)] space-y-8">
            <p className="text-[var(--color-text-muted)] leading-relaxed">
              Ao acessar ou usar o MarketList, você concorda em estar vinculado a
              estes Termos de Serviço.
            </p>

            <hr className="border-[var(--color-border)]" />

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                1. Descrição do Serviço
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                O MarketList é uma plataforma digital que permite aos usuários:
              </p>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1">
                <li>Criar e gerenciar listas de compras</li>
                <li>Gerar planos de refeições com IA</li>
                <li>Organizar rotinas de alimentação e compras</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                2. Elegibilidade
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Você deve ter pelo menos 13 anos de idade para usar o serviço.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                3. Contas de Usuário
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                Você é responsável por:
              </p>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1 mb-4">
                <li>Manter a confidencialidade de sua conta</li>
                <li>Todas as atividades realizadas em sua conta</li>
              </ul>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Não nos responsabilizamos por acesso não autorizado decorrente de
                negligência do usuário.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                4. Uso Aceitável
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                Você concorda em NÃO:
              </p>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1">
                <li>Usar o serviço para fins ilegais</li>
                <li>Tentar acessar dados de outros usuários</li>
                <li>Fazer engenharia reversa ou explorar o sistema</li>
                <li>Abusar dos recursos de IA</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                5. Assinatura e Pagamentos
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                Alguns recursos podem exigir assinatura paga.
              </p>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1">
                <li>Os pagamentos são processados por provedores terceiros</li>
                <li>Os preços podem ser alterados com aviso prévio</li>
                <li>Reembolsos seguem as leis aplicáveis e as políticas das
                    plataformas (App Store / Google Play)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                6. Propriedade Intelectual
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                Todos os direitos relacionados ao app, incluindo:
              </p>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1 mb-4">
                <li>Design</li>
                <li>Código</li>
                <li>Marca</li>
                <li>Conteúdo</li>
              </ul>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                pertencem ao MarketList.
              </p>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Você não pode copiar, distribuir ou modificar sem autorização.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                7. Isenção de Responsabilidade – IA
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                O conteúdo gerado por IA é fornecido apenas para fins
                informativos.
              </p>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                Não garantimos:
              </p>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1 mb-4">
                <li>Precisão</li>
                <li>Correção nutricional</li>
                <li>Adequação a dietas específicas</li>
              </ul>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Os usuários são responsáveis por suas próprias decisões.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                8. Rescisão
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Podemos suspender ou encerrar contas que violem estes termos,
                abusem da plataforma ou representem riscos de segurança.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                9. Isenção de Garantias
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                O serviço é fornecido &quot;como está&quot; e &quot;conforme
                disponível&quot;.
              </p>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Não garantimos disponibilidade contínua nem operação livre de
                erros.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                10. Limitação de Responsabilidade
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                Na máxima extensão permitida por lei, o MarketList não se
                responsabiliza por:
              </p>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1">
                <li>Danos indiretos</li>
                <li>Perda de dados</li>
                <li>Perda de lucros</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                11. Alterações nos Termos
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Podemos atualizar estes Termos a qualquer momento. O uso
                continuado implica aceitação.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                12. Lei Aplicável
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Estes Termos são regidos pelas leis do Brasil.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                13. Contato
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                <a
                  href="mailto:support@marketlist.app"
                  className="text-[var(--color-primary)] hover:underline"
                >
                  support@marketlist.app
                </a>
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-[var(--color-border)]">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[var(--color-primary)] hover:underline font-medium"
            >
              ← Voltar ao início
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
