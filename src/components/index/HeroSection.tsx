import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, TrendingUp, Sparkles } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="pt-24 pb-16 section-gradient relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 gradient-bg opacity-10 rounded-full hero-float"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-accent opacity-15 rounded-full hero-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-primary opacity-10 rounded-full hero-float" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              {/* <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-full px-4 py-2 mb-4 animate-fade-in-up delay-100">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-bold text-primary">AI-Powered Automation</span>
              </div> */}
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-strong animate-[fade-in-left_1.5s_cubic-bezier(0.4,0,0.2,1)_both] leading-tight">
                Automate the Work That{' '}
                <span className="gradient-text">Slows You Down</span>
              </h1>
              <p className="text-xl text-readable leading-relaxed font-semibold animate-[fade-in-left_2s_cubic-bezier(0.4,0,0.2,1)_both] delay-100">
                Valinor embeds directly into your Enterpises tools across ERP, productivity, and communication to eliminate repetitive admin tasks—so your team can focus on what really matters.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-[fade-in-up_1.2s_cubic-bezier(0.4,0,0.2,1)_both] delay-1000">
              <Button size="lg" className="gradient-bg text-white text-lg px-8 py-6 group font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105">
                Start Saving Time
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 border-2 border-primary text-primary hover:gradient-bg hover:text-white font-bold transition-all hover:scale-105 metallic-hover"
              >
                See V•Pulse in Action
              </Button>
            </div>
            
            <div className="grid grid-cols-3 gap-6 pt-6">
              <div
                className="metric-card metric-card-primary text-center hover:-translate-y-1 group animate-[jump-in_2s_cubic-bezier(0.4,0,0.2,1)_both]"
                style={{ animationDelay: '0.1s' }}
              >
                <div className="stat-big metallic-hover transition-all duration-300 bg-clip-text text-transparent">
                  30,000+
                </div>
                <div className="text-sm text-readable font-bold">Hours saved/year</div>
              </div>
              <div
                className="metric-card metric-card-accent text-center hover:-translate-y-1 group animate-[jump-in_5s_cubic-bezier(0.4,0,0.2,1)_both]"
                style={{ animationDelay: '0.3s' }}
              >
                <div className="stat-big metallic-hover transition-all duration-300">
                  90%
                </div>
                <div className="text-sm text-readable font-bold">Admin time cut</div>
              </div>
              <div
                className="metric-card metric-card-primary text-center hover:-translate-y-1 group animate-[jump-in_2s_cubic-bezier(0.4,0,0.2,1)_both]"
                style={{ animationDelay: '0.5s' }}
              >
                <div className="stat-big metallic-hover transition-all duration-300">
                  €850K
                </div>
                <div className="text-sm text-readable font-bold">Customer savings</div>
              </div>
            </div>
          </div>
          
          <div className="relative animate-fade-in-up delay-400 mt-4">
            <div className="impact-card-primary rounded-2xl p-8 shadow-xl hover-glow">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-strong">Manual Workflow</h3>
                  <div className="text-destructive text-sm font-bold bg-destructive/10 px-4 py-2 rounded-full border border-destructive/20">❌ Slow & Error-prone</div>
                </div>
                
                <div className="space-y-3">
                  <div className=" border border-destructive/20 rounded-lg p-4 hover:-translate-y-1 pulse-red-glow">
                    <div className="text-sm text-destructive font-bold">📧 Email Processing</div>
                    <div className="text-xs text-readable font-bold">17 FTEs • Manual sorting</div>
                  </div>
                  <div className=" border border-destructive/20 rounded-lg p-4 hover:-translate-y-1 pulse-red-glow">
                    <div className="text-sm text-destructive font-bold">📊 Data Entry</div>
                    <div className="text-xs text-readable font-bold">Hours daily • Human errors</div>
                  </div>
                  <div className=" border border-destructive/20 rounded-lg p-4 hover:-translate-y-1 pulse-red-glow">
                    <div className="text-sm text-destructive font-bold">🔄 ERP Updates</div>
                    <div className="text-xs text-readable font-bold">Manual sync • Delays</div>
                  </div>
                </div>
                
                <div className="flex justify-center py-4">
                  <div className="w-12 h-1 gradient-bg rounded-full flow-animation"></div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-strong">V•Pulse Automation</h3>
                    <div className="text-accent text-sm font-bold bg-accent/10 px-4 py-2 rounded-full border border-accent/20">✅ Fast & Reliable</div>
                  </div>
                  
                  <div className="space-y-3">
                   <div
                      className="bg-gradient-to-r from-accent/5 to-primary/5 border border-accent/20 rounded-lg p-4 hover-glow animate-[fade-in-up_2.5s_cubic-bezier(0.4,0,0.2,1)_both]"
                    >
                      <div className="text-sm text-primary font-bold flex items-center">
                        <Zap className="h-4 w-4 mr-2" />
                        Auto Email Processing
                      </div>
                      <div className="text-xs text-readable font-bold">€850K saved • Zero errors</div>
                    </div>
                    <div
                      className="bg-gradient-to-r from-accent/5 to-primary/5 border border-accent/20 rounded-lg p-4 hover-glow animate-[fade-in-up_3s_cubic-bezier(0.4,0,0.2,1)_both]"
                    >
                      <div className="text-sm text-primary font-bold flex items-center">
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Smart Data Flow
                      </div>
                      <div className="text-xs text-readable font-bold">Real-time • ERP integrated</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
