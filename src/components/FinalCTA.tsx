
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";

const FinalCTA = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <div className="space-y-10">
          <h2 className="text-5xl md:text-6xl font-bold">
            Let's Reclaim Time.
            <br />
            <span className="text-gradient">What's Your First Task?</span>
          </h2>
          
          <p className="text-2xl text-white/70 max-w-3xl mx-auto">
            Start with one workflow. Watch it transform your entire operation.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              size="lg" 
              className="group bg-primary hover:bg-primary/90 text-white px-16 py-8 text-xl font-semibold rounded-2xl red-glow"
              onClick={() => window.location.href = 'mailto:admin@valinorenterprises.com'}
            >
              Talk to Us
              <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="px-16 py-8 text-xl border-white/20 hover:border-primary/50 hover:bg-primary/10 text-white rounded-2xl"
              onClick={() => document.getElementById('interactive-prompt')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Replay Automation Example
            </Button>
          </div>

          <div className="flex items-center justify-center gap-3 text-white/50">
            <Mail className="w-5 h-5" />
            <span>admin@valinorenterprises.com</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
