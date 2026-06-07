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

export default function HomePage() {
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
    </>
  );
}
