
const Performance = () => {
  const metrics = [
    {
      metric: "Email Processing",
      manual: "5–15 mins/email",
      vpulse: "<1 min/email"
    },
    {
      metric: "Form Filling Accuracy",
      manual: "~85%",
      vpulse: ">99%"
    },
    {
      metric: "Supplier Response Cycle",
      manual: "3–4 days",
      vpulse: "<1 day"
    },
    {
      metric: "FTE Hours Reclaimed",
      manual: "30,000+/year",
      vpulse: "Equivalent of 17 FTEs"
    }
  ];

  return (
    <section id="performance" className="min-h-screen py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* Performance Metrics */}
        <div className="text-center space-y-12">
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white">
            V‑Pulse Performance
          </h2>

          <div className="overflow-hidden rounded-lg border border-white/10 bg-white/5 backdrop-blur-sm">
            <div className="grid grid-cols-3 bg-white/10 text-sm font-medium text-white">
              <div className="p-4 text-left">Metric</div>
              <div className="p-4 text-center border-l border-white/10">Manual Workflow</div>
              <div className="p-4 text-center border-l border-white/10">With V‑Pulse</div>
            </div>
            
            {metrics.map((row, index) => (
              <div key={index} className="grid grid-cols-3 border-t border-white/10 hover:bg-white/5 transition-colors">
                <div className="p-4 text-white/90 text-left">{row.metric}</div>
                <div className="p-4 text-white/70 text-center border-l border-white/10">{row.manual}</div>
                <div className="p-4 text-primary font-medium text-center border-l border-white/10">{row.vpulse}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Real Use Case */}
        <div className="text-center max-w-4xl mx-auto space-y-8">
          <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-white">
            Real Use Case – Audi Exclusive
          </h3>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-white/5 rounded-lg border border-white/10 backdrop-blur-sm">
              <h4 className="font-medium text-white mb-4">Before V‑Pulse</h4>
              <p className="text-sm text-white/70">
                17 staff manually processed emails, extracted order data, and updated SAP.
              </p>
            </div>

            <div className="p-6 bg-primary/10 rounded-lg border border-primary/20 backdrop-blur-sm">
              <h4 className="font-medium text-primary mb-4">With V‑Pulse</h4>
              <p className="text-sm text-white/80">
                All data parsed and posted to SAP in real time. Full traceability. €850K/year saved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Performance;
