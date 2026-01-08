import Header from "@/components/Header";
import Footer from "@/components/index/Footer";
import React from "react";


const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "For individuals and small teams getting started.",
    features: [
      "Up to 3 users",
      "Basic integrations",
      "Community support",
      "Core automations",
    ],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Growth",
    price: "$49/mo",
    description: "For growing teams that need more power and flexibility.",
    features: [
      "Up to 20 users",
      "All integrations",
      "Priority email support",
      "Advanced automations",
      "Custom dashboards",
    ],
    cta: "Start Free Trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations with advanced needs.",
    features: [
      "Unlimited users",
      "Premium integrations",
      "Dedicated account manager",
      "Custom automations",
      "SSO & advanced security",
      "24/7 support",
    ],
    cta: "Contact Sales",
    highlight: false,
  },
];

const Pricing = () => (

  <section className="py-20 pt-36 bg-background min-h-screen">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-black text-strong mb-4">Pricing</h1>
        <p className="text-xl text-readable max-w-2xl mx-auto">
          Simple, transparent pricing that scales with your business. No hidden fees.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {plans.map((plan, idx) => (
          <div
            key={plan.name}
            className={`rounded-2xl shadow-xl p-8 bg-card border transition-transform duration-300 hover:scale-105 flex flex-col ${
              plan.highlight
                ? "border-primary shadow-2xl scale-105"
                : "border-accent/40"
            } flex-1`} // <-- Make each card take equal height
          >
            <div className="flex-1 flex flex-col">
              <h2 className="text-2xl font-black mb-2 text-strong">{plan.name}</h2>
              <div className="text-4xl font-black mb-2 text-primary">
                {plan.price}
              </div>
              <div className="mb-6 text-readable">{plan.description}</div>
              <ul className="mb-8 space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center text-readable">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              {/* This empty div takes up remaining space to push the button down */}
              <div className="flex-grow" />
              <button
                className={`w-full py-3 rounded-lg font-black transition-all duration-200 mt-6 ${
                  plan.highlight
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-primary text-strong hover:bg-muted-foreground/10"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-12 text-subtle text-sm">
        Need a custom plan or have questions? <a href="/contact" className="underline text-accent">Contact us</a>
      </div>
    </div>
  </section>
);

export default Pricing;