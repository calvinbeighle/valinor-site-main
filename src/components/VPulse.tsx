
const VPulse = () => {
  return (
    <section id="v-pulse" className="min-h-screen flex items-center justify-center px-6 bg-background">
      <div className="text-center max-w-3xl mx-auto space-y-12">
        {/* Headline */}
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white">
          Meet V‑Pulse. Your AI Admin Engine.
        </h2>

        {/* Description */}
        <div className="space-y-8 text-white/80">
          <div className="flex items-start gap-4 text-left max-w-2xl mx-auto">
            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
            <p className="text-lg leading-relaxed">
              Understands emails, forms, and attachments — no templates required.
            </p>
          </div>
          
          <div className="flex items-start gap-4 text-left max-w-2xl mx-auto">
            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
            <p className="text-lg leading-relaxed">
              Executes workflows directly in your ERP — no new tools or dashboards.
            </p>
          </div>
          
          <div className="flex items-start gap-4 text-left max-w-2xl mx-auto">
            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
            <p className="text-lg leading-relaxed">
              Flags issues with context — not just alerts, but smart escalations.
            </p>
          </div>
        </div>

        {/* Subtle accent */}
        <div className="w-12 h-px bg-primary/30 mx-auto" />
      </div>
    </section>
  );
};

export default VPulse;
