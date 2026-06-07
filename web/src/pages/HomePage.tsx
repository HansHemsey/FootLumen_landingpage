import { lazy, Suspense, useEffect, useState } from "react";
import GradientBackground from "../components/GradientBackground";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ScrollProgressBar from "../components/ScrollProgressBar";
import { trackEvent } from "../analytics/tracking";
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

const betaSubmittedStorageKey = "footlumen-beta-submitted";
const betaDismissedSessionKey = "footlumen-beta-dismissed-session";
const BetaTesterModal = lazy(() => import("../components/BetaTesterModal"));

export default function HomePage() {
  const [betaModalOpen, setBetaModalOpen] = useState(false);

  useEffect(() => {
    const alreadySubmitted = window.localStorage.getItem(betaSubmittedStorageKey) === "true";
    const dismissedThisSession = window.sessionStorage.getItem(betaDismissedSessionKey) === "true";

    if (alreadySubmitted || dismissedThisSession) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      trackEvent("beta_modal_open");
      setBetaModalOpen(true);
    }, site.beta.delayMs);

    return () => window.clearTimeout(timeout);
  }, []);

  function closeBetaModal() {
    window.sessionStorage.setItem(betaDismissedSessionKey, "true");
    setBetaModalOpen(false);
  }

  function markBetaSubmitted() {
    trackEvent("beta_submit_success");
    window.localStorage.setItem(betaSubmittedStorageKey, "true");
  }

  return (
    <>
      <ScrollProgressBar />
      <GradientBackground />
      <Navbar />
      <main id="main-content">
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
      {betaModalOpen ? (
        <Suspense fallback={null}>
          <BetaTesterModal open={betaModalOpen} onClose={closeBetaModal} onSubmitted={markBetaSubmitted} />
        </Suspense>
      ) : null}
    </>
  );
}
