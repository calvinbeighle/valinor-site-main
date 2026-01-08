
import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Header from "@/components/Header";
import PromptSection from "@/components/PromptSection";
import VPulse from "@/components/VPulse";
import VPulseDetails from "@/components/VPulseDetails";
import Performance from "@/components/Performance";
import Footer from "@/components/index/Footer";

const PromptPage = () => {
  const [showLoading, setShowLoading] = useState(true);

  const handleLoadComplete = () => {
    setShowLoading(false);
  };

  return (
    <>
      {/* {showLoading && <LoadingScreen onLoadComplete={handleLoadComplete} />} */}
      <div className={`min-h-screen bg-background transition-opacity duration-500 `}>
        <Header />
        <PromptSection />
      </div>
    </>
  );
};

export default PromptPage;
