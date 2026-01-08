import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/index/Footer";

const testimonials = [
  {
    name: "Sarah T.",
    company: "Acme Manufacturing",
    quote:
      "Valinor transformed our operations. We saw a 50% reduction in manual work and our team is happier and more productive.",
  },
  {
    name: "James L.",
    company: "Global Logistics",
    quote:
      "Implementation was fast and painless. We saw ROI in the first week and our processes are now truly real-time.",
  },
  {
    name: "Priya S.",
    company: "TechNova",
    quote:
      "The integration with our ERP was seamless. Valinor’s automation and insights have been a game changer for our business.",
  },
];

const stats = [
  { value: "62%", label: "Time savings" },
  { value: "10h", label: "Per week/employee saved" },
  { value: "2x", label: "Number of issues resolved" },
];

const ProvenResults = () => (
  <>
    <Header />
    <main>
      <section className="py-20 section-primary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-black text-navy mb-4">Proven Results</h1>
            <p className="text-xl text-grey-blue max-w-2xl mx-auto font-bold">
              See how teams are achieving more with Valinor.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto mb-16">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/80 dark:bg-black/40 rounded-xl shadow-lg p-8 flex flex-col items-center"
              >
                <span className="text-5xl font-normal text-primary mb-2">{stat.value}</span>
                <span className="text-lg font-extralight text-readable text-center">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* Testimonials */}
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-card rounded-xl shadow-lg p-8 flex flex-col items-center"
              >
                <div className="italic text-lg text-strong mb-4">"{t.quote}"</div>
                <div className="mt-auto text-subtle text-sm font-bold">
                  — {t.name}, {t.company}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </>
);

export default ProvenResults;