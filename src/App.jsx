import { useEffect, useMemo, useState } from "react";
import { Header } from "./components/Header";
import {
  BenefitsSection,
  ComparisonSection,
  ContactSection,
  ControlSection,
  DemoSection,
  FAQSection,
  FinalCTASection,
  Footer,
  HeroSection,
  PlansSection,
  ProblemSection,
  SolutionSection,
  StepsSection,
  TestimonialsSection,
} from "./components/Sections";
import { translations } from "./data/translations";

const sectionIds = {
  pt: ["inicio", "problema", "solucao", "sem-taxas", "beneficios", "como-funciona", "demonstracao", "planos", "contato"],
  es: ["inicio", "problema", "solucion", "sin-comisiones", "beneficios", "como-funciona", "demostracion", "planes", "contacto"],
};

function App() {
  const [lang, setLang] = useState("pt");
  const t = useMemo(() => translations[lang], [lang]);
  const ids = sectionIds[lang];

  useEffect(() => {
    document.documentElement.lang = t.locale;
    document.title = t.seo.title;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", t.seo.description);
    }
  }, [t]);

  return (
    <div className="site-shell relative min-h-screen overflow-hidden">
      <div className="hero-premium-bg" />
      <div className="hero-fade" />
      <Header t={t} lang={lang} setLang={setLang} ids={ids} />
      <main className="relative z-10">
        <HeroSection t={t} id={ids[0]} stepsId={ids[5]} lang={lang} />
        <ProblemSection t={t} id={ids[1]} />
        <SolutionSection t={t} id={ids[2]} />
        <ControlSection t={t} id={ids[3]} />
        <BenefitsSection t={t} id={ids[4]} />
        <StepsSection t={t} id={ids[5]} />
        <DemoSection t={t} id={ids[6]} lang={lang} />
        <ComparisonSection t={t} />
        <PlansSection t={t} id={ids[7]} />
        <TestimonialsSection t={t} />
        <FAQSection t={t} />
        <FinalCTASection t={t} />
        <ContactSection t={t} id={ids[8]} />
      </main>
      <Footer t={t} ids={ids} setLang={setLang} lang={lang} />
    </div>
  );
}

export default App;
