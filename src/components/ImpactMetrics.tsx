
import { Card } from "@/components/ui/card";
import { TrendingUp, Clock, Users, Target } from "lucide-react";

const metrics = [
  {
    icon: TrendingUp,
    value: "€850K",
    label: "saved per year",
    description: "Proven ROI through automation",
    color: "text-primary"
  },
  {
    icon: Clock,
    value: "90%",
    label: "admin workload reduction",
    description: "Time redirected to strategic work",
    color: "text-primary"
  },
  {
    icon: Users,
    value: "17",
    label: "FTEs replaced",
    description: "Equivalent workforce automation",
    color: "text-primary"
  },
  {
    icon: Target,
    value: "1,000+",
    label: "compliance tasks/month",
    description: "Handled automatically",
    color: "text-primary"
  }
];

const ImpactMetrics = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Business <span className="text-gradient">Impact</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Enterprise automation that delivers quantifiable results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <Card 
              key={metric.label}
              className="automation-card p-8 text-center group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="space-y-6">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <metric.icon className="w-8 h-8 text-primary" />
                </div>
                
                <div className="space-y-3">
                  <div className="text-4xl font-bold metric-value">
                    {metric.value}
                  </div>
                  <div className="font-semibold text-white uppercase tracking-wider text-sm">
                    {metric.label}
                  </div>
                  <div className="text-white/60 text-sm">
                    {metric.description}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;
