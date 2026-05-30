import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Background from "./components/layout/Background";
import SolutionsSection from "./components/sections/Solutions";
import CloudBankingSection from "./components/sections/Banking";
import CoreBankingFeaturesSection from "./components/sections/Features";
import CTABannerSection from "./components/sections/CtaBanner";
import BankingShowcaseSection from "./components/sections/DigitalBanking";
import InsightsSection from "./components/sections/Insights";
import CaseStudiesSection from "./components/sections/CaseStudies";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <>
      <Background>
        <Navbar />
        <Hero />
        <SolutionsSection />
        <CloudBankingSection />
        <CoreBankingFeaturesSection />
        <CTABannerSection />
        <BankingShowcaseSection />
        <InsightsSection />
        <CaseStudiesSection />
        <Footer/>
      </Background>
    </>
  );
}

export default App;
