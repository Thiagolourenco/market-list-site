import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export const metadata: Metadata = {
  title: "Política de Privacidade – MarketList",
  description:
    "Política de Privacidade do MarketList. Saiba como coletamos, usamos e protegemos seus dados.",
};

export default function PrivacyPage() {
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
              Política de Privacidade – MarketList
            </h1>
            <p className="text-[var(--color-text-muted)] text-sm">
              Última atualização: Março de 2026
            </p>
          </header>

          <div className="prose prose-lg max-w-none text-[var(--color-text)] space-y-8">
            <p className="text-[var(--color-text-muted)] leading-relaxed">
              O MarketList (&quot;nós&quot;, &quot;nosso&quot; ou &quot;nós&quot;) está
              comprometido em proteger sua privacidade e garantir transparência
              quanto ao uso de seus dados pessoais.
            </p>
            <p className="text-[var(--color-text-muted)] leading-relaxed">
              Esta Política de Privacidade explica como coletamos, usamos,
              armazenamos e protegemos suas informações quando você utiliza
              nosso aplicativo móvel e serviços.
            </p>

            <hr className="border-[var(--color-border)]" />

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                1. Controlador de Dados
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                O MarketList é o controlador de dados responsável por seus
                dados pessoais.
              </p>
              <p className="text-[var(--color-text-muted)] leading-relaxed mt-2">
                Contato:{" "}
                <a
                  href="mailto:support@marketlist.app"
                  className="text-[var(--color-primary)] hover:underline"
                >
                  support@marketlist.app
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                2. Informações que Coletamos
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                Podemos coletar as seguintes categorias de dados:
              </p>

              <h3 className="text-lg font-medium text-[var(--color-text)] mb-2">
                2.1 Dados Pessoais
              </h3>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1 mb-4">
                <li>Nome</li>
                <li>Endereço de e-mail</li>
                <li>Credenciais de conta (via provedores de autenticação)</li>
              </ul>

              <h3 className="text-lg font-medium text-[var(--color-text)] mb-2">
                2.2 Dados de Uso
              </h3>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1 mb-4">
                <li>Interações no app (recursos usados, ações realizadas)</li>
                <li>Informações do dispositivo (modelo, versão do SO)</li>
                <li>Dados de log (relatórios de falha, desempenho)</li>
              </ul>

              <h3 className="text-lg font-medium text-[var(--color-text)] mb-2">
                2.3 Dados Gerados
              </h3>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1">
                <li>Listas de compras</li>
                <li>Planos de refeições</li>
                <li>Preferências e configurações</li>
                <li>Conteúdo gerado por IA com base em suas entradas</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                3. Como Usamos Seus Dados
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                Processamos seus dados para as seguintes finalidades:
              </p>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1 mb-4">
                <li>Fornecer e operar o serviço</li>
                <li>Personalizar sua experiência (listas, planos de refeições, sugestões)</li>
                <li>Melhorar o desempenho e os recursos do app</li>
                <li>Prestar suporte ao cliente</li>
                <li>Garantir segurança e prevenir fraudes</li>
                <li>Cumprir obrigações legais</li>
              </ul>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Base legal (LGPD/GDPR): Consentimento; Legítimo interesse;
                Execução contratual.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                4. Processamento por IA
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-2">
                O MarketList pode usar inteligência artificial para:
              </p>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1 mb-4">
                <li>Gerar planos de refeições</li>
                <li>Sugerir listas de compras</li>
                <li>Analisar preferências do usuário</li>
              </ul>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-2">
                Suas entradas podem ser processadas por serviços de IA para
                fornecer esses recursos.
              </p>
              <p className="text-[var(--color-text-muted)] leading-relaxed font-medium">
                NÃO usamos seus dados para treinar modelos de IA públicos.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                5. Compartilhamento de Dados
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                Não vendemos seus dados pessoais.
              </p>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-2">
                Podemos compartilhar seus dados com:
              </p>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1 mb-4">
                <li>Provedores de nuvem (ex.: banco de dados e hospedagem)</li>
                <li>Serviços de autenticação</li>
                <li>Provedores de análise</li>
                <li>Provedores de serviços de IA (para geração de recursos)</li>
              </ul>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Todas as terceiras partes são contratualmente obrigadas a
                proteger seus dados.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                6. Armazenamento e Retenção
              </h2>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1">
                <li>Os dados são armazenados em infraestrutura em nuvem segura</li>
                <li>Retemos seus dados apenas pelo tempo necessário</li>
                <li>Você pode solicitar exclusão a qualquer momento</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                7. Seus Direitos (LGPD)
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
                Nos termos da lei brasileira (LGPD), você tem direito a:
              </p>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1 mb-4">
                <li>Confirmar o processamento de dados</li>
                <li>Acessar seus dados</li>
                <li>Corrigir dados inexatos</li>
                <li>Solicitar anonimização ou exclusão</li>
                <li>Revogar o consentimento</li>
              </ul>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Para exercer seus direitos:{" "}
                <a
                  href="mailto:support@marketlist.app"
                  className="text-[var(--color-primary)] hover:underline"
                >
                  support@marketlist.app
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                8. Medidas de Segurança
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed mb-2">
                Implementamos medidas técnicas e organizacionais adequadas,
                incluindo:
              </p>
              <ul className="list-disc pl-6 text-[var(--color-text-muted)] space-y-1">
                <li>Criptografia (em trânsito e em repouso, quando aplicável)</li>
                <li>Controle de acesso</li>
                <li>Monitoramento e registro</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                9. Privacidade de Crianças
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                O MarketList não se destina a menores de 13 anos. Não
                coletamos dados de crianças de forma consciente.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                10. Transferências Internacionais
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Seus dados podem ser processados em servidores localizados fora
                de seu país. Garantimos que medidas de salvaguarda adequadas
                estejam em vigor.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                11. Cookies e Rastreamento
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Podemos usar tecnologias de rastreamento para analisar o uso e
                melhorar o desempenho.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                12. Alterações nesta Política
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Podemos atualizar esta Política de Privacidade periodicamente.
                Notificaremos os usuários quando exigido.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-[var(--color-text)] mb-4">
                13. Contato
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">
                Dúvidas ou solicitações:{" "}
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
