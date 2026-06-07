import { useEffect, useState } from "react";
import BetaTesterModal from "../components/BetaTesterModal";
import GradientBackground from "../components/GradientBackground";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ScrollProgressBar from "../components/ScrollProgressBar";
import Seo from "../components/Seo";
import { site } from "../config/site";
import AnalysisExamples from "../sections/AnalysisExamples";
import FAQ from "../sections/FAQ";
import Features from "../sections/Features";
import FinalCTA from "../sections/FinalCTA";
import Hero from "../sections/Hero";
import HowItWorks from "../sections/HowItWorks";
import NoBetTransparency from "../sections/NoBetTransparency";
import Pricing from "../sections/Pricing";
import Problem from "../sections/Problem";
import ResponsibleGaming from "../sections/ResponsibleGaming";
import Solution from "../sections/Solution";
import WhyDiscord from "../sections/WhyDiscord";
import WorldCup2026 from "../sections/WorldCup2026";

const betaSubmittedStorageKey = "soccer-pronos-beta-submitted";
const betaDismissedSessionKey = "soccer-pronos-beta-dismissed-session";

export default function HomePage() {
  const [betaModalOpen, setBetaModalOpen] = useState(false);

  useEffect(() => {
    const alreadySubmitted = window.localStorage.getItem(betaSubmittedStorageKey) === "true";
    const dismissedThisSession = window.sessionStorage.getItem(betaDismissedSessionKey) === "true";

    if (alreadySubmitted || dismissedThisSession) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      setBetaModalOpen(true);
    }, site.beta.delayMs);

    return () => window.clearTimeout(timeout);
  }, []);

  function closeBetaModal() {
    window.sessionStorage.setItem(betaDismissedSessionKey, "true");
    setBetaModalOpen(false);
  }

  function markBetaSubmitted() {
    window.localStorage.setItem(betaSubmittedStorageKey, "true");
  }

  return (
    <>
      <Seo title={site.seo.title} description={site.seo.description} />
      <ScrollProgressBar />
      <GradientBackground />
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <WhyDiscord />
        <Features />
        <WorldCup2026 />
        <AnalysisExamples />
        <NoBetTransparency />
        <Pricing />
        <FAQ />
        <ResponsibleGaming />
        <FinalCTA />
      </main>
      <Footer />
      <BetaTesterModal open={betaModalOpen} onClose={closeBetaModal} onSubmitted={markBetaSubmitted} />
    </>
  );
}
