
import { Card } from "@/components/ui/card";
import { FileText, AlertTriangle, Inbox, ShoppingCart } from "lucide-react";

const automationCards = [
  {
    icon: ShoppingCart,
    title: "Auto-generate Purchase Orders",
    description: "Convert supplier emails directly into POs with full SAP integration and vendor validation",
    metric: "99.7% accuracy"
  },
  {
    icon: FileText,
    title: "Fill Compliance Docs Instantly", 
    description: "Extract structured data from unstructured sources and auto-complete regulatory forms",
    metric: "17 FTEs replaced"
  },
  {
    icon: Inbox,
    title: "Clean Up Supplier Communication",
    description: "Smart email categorization, routing, and automated responses based on content analysis",
    metric: "30,000+ hours saved"
  },
  {
    icon: AlertTriangle,
    title: "Detect ERP Anomalies & Escalate",
    description: "Intelligent monitoring with automated escalation workflows and predictive alerts",
    metric: "0.3s response time"
  }
];

const AutomationCards = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What Valinor <span className="text-gradient">Automates</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            From manual data entry to complex workflow orchestration, Valinor handles it all
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {automationCards.map((card, index) => (
            <Card 
              key={card.title}
              className="automation-card p-8 group cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div className="p-4 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                    <card.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-xs bg-primary/20 text-primary px-3 py-1 rounded-full border border-primary/30">
                    {card.metric}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                  {card.title}
                </h3>
                
                <p className="text-white/70 leading-relaxed text-lg">
                  {card.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AutomationCards;
