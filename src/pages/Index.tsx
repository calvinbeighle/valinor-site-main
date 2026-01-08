
import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Header from "@/components/Header";
import HeroSection from "@/components/index/HeroSection";
import ProblemSection from "@/components/index/ProblemSection";
import VPulseIntro from "@/components/index/VPulseIntro";
import RealWorkflowsSection from "@/components/index/RealWorkflowsSection";
import SetupSection from "@/components/index/SetupSection";
import HowItWorksSection from "@/components/index/HowItWorksSection";
import ResultsSection from "@/components/index/ResultsSection";
import WhyValinorSection from "@/components/index/WhyValinorSection";
import CTASection from "@/components/index/CTASection";
import Footer from "@/components/index/Footer";
import PromptSection from "@/components/PromptSection";
import BigStatistics from "@/components/index/BigStatistics";
import ProblemSolution from "@/components/index/ProblemSolution";
import Pricing from "@/components/index/Pricing";

const Index = () => {
  const [showLoading, setShowLoading] = useState(true);

  const handleLoadComplete = () => {
    setShowLoading(false);
  };

  return (
    <>
      {/* {showLoading && <LoadingScreen onLoadComplete={handleLoadComplete} />} */}
      <div className={`min-h-screen bg-background transition-opacity duration-500`}>
        <Header />
        <VPulseIntro />
       <BigStatistics /> 
       <ProblemSolution />
        <RealWorkflowsSection />
        <SetupSection />   
        <PromptSection />
        <HowItWorksSection />
        <Pricing />
        <Footer />     
      </div>
    </>
  );
};

export default Index;
