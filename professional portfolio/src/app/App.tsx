import { useCallback, useState } from "react";
import { MotionConfig } from "motion/react";
import { IntroLoader } from "./components/IntroLoader";
import { CustomCursor } from "./components/CustomCursor";
import { GlowCursor } from "./components/GlowCursor";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Journey } from "./components/Journey";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Achievements } from "./components/Achievements";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const revealHero = useCallback(() => setHeroReady(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh]" style={{ backgroundColor: "#FAFAF7" }}>
        <IntroLoader onFinished={revealHero} />
        <CustomCursor />
        <GlowCursor />
        <Navigation />
        <main>
          <Hero ready={heroReady} />
          <About />
          <Journey />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
