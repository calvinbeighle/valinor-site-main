import React from "react";
import Header from "@/components/Header";
import HowItWorksSection from "@/components/index/HowItWorksSection";

const HowItWorks = () => (
  <>
    <Header />
    <main>
      <section className="py-20 section-accent">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-black text-navy mb-4">How It Works</h1>
            <p className="text-xl text-grey-blue max-w-2xl mx-auto font-bold">
              Discover how Valinor delivers results fast, integrates deeply, and grows with your team.
            </p>
          </div>
          <HowItWorksSection />
        </div>
      </section>
    </main>
  </>
);

export default HowItWorks;