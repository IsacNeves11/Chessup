import { useEffect, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import FeatureCard from "./components/FeatureCard.jsx";
import GameSection from "./components/GameSection.jsx";
import { ChallengesSection, HistorySection, LearningSection } from "./components/ContentSections.jsx";
import AboutPage from "./components/AboutPage.jsx";
import SupportPage from "./components/SupportPage.jsx";
import Footer from "./components/Footer.jsx";
import AccountPage from "./components/AccountPage.jsx";

const features = [
  { icon: "♟", iconClass: "icon-blue", title: "Jogar xadrez", description: "Faça jogadas legais, acompanhe o relógio e pratique contra outra pessoa ou contra o computador.", linkText: "Ver demonstração →", href: "#tabuleiro" },
  { icon: "✦", iconClass: "icon-green", title: "Desafios", description: "Ideias de exercícios para treinar o raciocínio e aprender táticas.", linkText: "Ver desafios →", href: "#problemas" },
  { icon: "◈", iconClass: "icon-gold", title: "Aprender", description: "Conteúdos introdutórios para entender os movimentos das peças.", linkText: "Aprender as regras →", href: "#aprendizado" }
];

function App() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1) || "inicio");

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash.slice(1) || "inicio");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (route === "sobre" || route === "suporte" || route === "conta") {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    if (route && route !== "inicio") {
      window.requestAnimationFrame(() => {
        document.getElementById(route)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [route]);

  const page = route === "sobre" ? "sobre" : route === "suporte" ? "suporte" : route === "conta" ? "conta" : "inicio";

  return (
    <>
      <Header currentPage={page} />
      {page === "sobre" ? (
        <AboutPage />
      ) : page === "suporte" ? (
        <SupportPage />
      ) : page === "conta" ? (
        <AccountPage />
      ) : (
        <main>
          <Hero />
          <section className="section container" id="recursos">
            <div className="section-heading">
              <span className="section-label">O que você pode explorar</span>
              <h2>Conhecimento que entra em jogo.</h2>
              <p>Explore o tabuleiro interativo, os desafios demonstrativos e os conteúdos introdutórios.</p>
            </div>
            <div className="feature-grid">
              {features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
            </div>
          </section>
          <GameSection />
          <ChallengesSection />
          <HistorySection />
          <LearningSection />
          <section className="learning-banner">
            <div className="learning-symbol" aria-hidden="true">♙</div>
            <div>
              <span className="section-label label-light">Chess Up</span>
              <h2>Estratégia também se aprende.</h2>
              <p>Esta versão apresenta o conceito visual do projeto e suas principais áreas.</p>
            </div>
            <a href="#sobre" className="button button-light">Sobre o projeto →</a>
          </section>
        </main>
      )}
      <Footer />
    </>
  );
}

export default App;