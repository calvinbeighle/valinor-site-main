
const VPulseDetails = () => {
  return (
    <section id="v-pulse-details" className="min-h-screen py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Section 1: Meet V-Pulse */}
        <div className="text-center max-w-4xl mx-auto space-y-8">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white">
            Meet V‑Pulse. Your AI Admin Layer.
          </h2>
          
          <p className="text-lg text-white/70 max-w-3xl mx-auto">
            An execution layer that plugs directly into your ERP — and handles admin work the moment it enters your inbox.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="space-y-6">
              <div className="flex items-start gap-4 text-left">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <p className="text-white/80">
                  Reads emails, attachments, and forms — no templates required
                </p>
              </div>
              
              <div className="flex items-start gap-4 text-left">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <p className="text-white/80">
                  Validates and executes ERP tasks like PO creation and compliance filing
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 text-left">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <p className="text-white/80">
                  Flags edge cases and routes them to the right team
                </p>
              </div>
              
              <div className="flex items-start gap-4 text-left">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                <p className="text-white/80">
                  Delivers ROI in weeks, not quarters — with zero system migration
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: How It Works */}
        <div className="text-center max-w-5xl mx-auto space-y-12">
          <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-white">
            How It Works Behind the Scenes
          </h3>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4 p-6 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 bg-primary rounded" />
              </div>
              <h4 className="font-medium text-white">Email Intake</h4>
              <p className="text-sm text-white/70">Parses unstructured requests</p>
            </div>

            <div className="space-y-4 p-6 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 bg-primary rounded-full" />
              </div>
              <h4 className="font-medium text-white">AI Brain</h4>
              <p className="text-sm text-white/70">Understands intent, validates logic</p>
            </div>

            <div className="space-y-4 p-6 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 bg-primary rounded-lg rotate-45" />
              </div>
              <h4 className="font-medium text-white">ERP Execution</h4>
              <p className="text-sm text-white/70">Triggers actions (POs, updates, logs)</p>
            </div>

            <div className="space-y-4 p-6 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 bg-primary rounded-full" />
              </div>
              <h4 className="font-medium text-white">Smart Escalation</h4>
              <p className="text-sm text-white/70">Flags anomalies, no dead ends</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VPulseDetails;
