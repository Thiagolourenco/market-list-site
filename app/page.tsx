import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Valor } from "./components/Valor";
import { Beneficios } from "./components/Beneficios";
import { ComoFunciona } from "./components/ComoFunciona";
import { AppPreview } from "./components/AppPreview";
import { PrecoCTA } from "./components/PrecoCTA";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Valor />
        <Beneficios />
        <ComoFunciona />
        <AppPreview />
        <PrecoCTA />
        <FAQ />
        <Footer />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "ListByMarket",
            applicationCategory: "LifestyleApplication",
            operatingSystem: "iOS, Android",
            description:
              "Organize listas de compras, planeje refeições com IA e aproveite receitas personalizadas. Tudo em um só app.",
            offers: {
              "@type": "Offer",
              price: "9.90",
              priceCurrency: "BRL",
            },
          }),
        }}
      />
    </>
  );
}
