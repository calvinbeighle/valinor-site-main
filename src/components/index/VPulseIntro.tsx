import React, { useEffect, useRef, useState } from 'react';
import { Activity, Zap, Shield, Cpu } from 'lucide-react';

const VPulseIntro = () => {
  const [orderProgress, setOrderProgress] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Animation state for staggered entrance
  const [showTitle, setShowTitle] = useState(false);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showBox, setShowBox] = useState(false);

  useEffect(() => {
    setOrderProgress(0); // Reset on mount
    const start = Date.now();
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const progress = Math.min((elapsed / 5000) * 100, 100);
      setOrderProgress(progress);
      if (progress >= 100 && intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }, 16); // ~60fps

    // Staggered entrance for title, subtitle, then box
    setTimeout(() => setShowTitle(true), 100);
    setTimeout(() => setShowSubtitle(true), 700);
    setTimeout(() => setShowBox(true), 1300);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <section className="py-20 pt-48 section-primary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2
            className={`
              text-3xl md:text-4xl font-black text-strong mb-6
              transition-all duration-700
              ${showTitle ? "opacity-100 translate-y-0 animate-fade-in-down" : "opacity-0 -translate-y-8"}
            `}
            style={{ transitionDelay: "0.1s" }}
          >
            Meet V•Pulse - <span className="gradient-text font-black">The Heartbeat of Your Operations</span>
          </h2>
          <p
            className={`
              text-xl text-readable max-w-4xl mx-auto leading-relaxed font-bold
              transition-all duration-700
              ${showSubtitle ? "opacity-100 translate-x-0 animate-fade-in-left" : "opacity-0 -translate-x-8"}
            `}
            style={{ transitionDelay: "0.3s" }}
          >
            While other tools sit next to your ERP, V•Pulse lives inside it—turning static workflows into real-time operations.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            className={`
              bg-secondary rounded-2xl p-8 shadow-xl relative overflow-hidden hover-glow
              transition-all duration-700
              ${showBox ? "opacity-100 translate-y-0 animate-fade-in-up" : "opacity-0 translate-y-12"}
            `}
            style={{ transitionDelay: "0.5s", animationDuration: "1.5s" }}
          >
            <div className="absolute top-0 left-0 right-0 h-2"></div>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <Activity className="h-8 w-8 text-blue-400 pulse-animation" />
                  <span className="text-2xl font-black gradient-text">V•Pulse</span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Zap className="h-5 w-5 text-yellow-300/80 mt-1" />
                    <div>
                      <div className="font-black text-strong">Deep system integration</div>
                      <div className="text-sm text-readable font-bold">Not a layer on top - connected through all your tools</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Cpu className="h-5 w-5 text-purple-400/80 mt-1" />
                    <div>
                      <div className="font-black text-strong">Intelligent Automation</div>
                      <div className="text-sm text-readable font-bold">Learns your patterns, automates 90% of the work</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Shield className="h-5 w-5 text-emerald-400/80 mt-1" />
                    <div>
                      <div className="font-black text-strong">Enterprise Security</div>
                      <div className="text-sm text-readable font-bold">Built for enterprise: secure, compliant, and scalable</div>
                    </div>
                  </div>
                </div>
                <div className="pt-4">
                  <p className=" font-black gradient-text italic">
                    "Get back your time. Focus on what matters."
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="impact-card-accent rounded-xl p-6 shadow-lg hover-lift">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-black text-strong">ERP Dashboard</span>
                      <div className="flex items-center space-x-2">
                        <div className="relative w-3 h-3">
                          {/* Pulsing ring */}
                          <span className="absolute inset-0 rounded-full bg-red-500/30 animate-pulse-ring"></span>
                          {/* Solid center */}
                          <span className="relative block w-3 h-3 bg-red-500 rounded-full shadow-md"></span>
                        </div>
                        <span className="text-xs text-accent font-black">Live</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-3 border border-primary/20 shadow-md hover-lift">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-strong font-black">Order Processing</span>
                          <span className="text-xs text-primary font-black">Automated</span>
                        </div>
                        <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${orderProgress}%`,
                              background: "linear-gradient(90deg, #60a5fa, #3b82f6)",
                            }}
                          ></div>
                        </div>
                      </div>
                      <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg p-3 border border-accent/20 shadow-md hover-lift">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-strong font-black">Data Sync</span>
                          <span className="text-xs text-accent font-black">Real-time</span>
                        </div>
                        <div className="mt-2 flex space-x-1">
                          {[1,2,3,4,5].map((i) => (
                            <div key={i} className={`w-2 h-2 bg-accent rounded-full animate-pulse shadow-sm`} style={{animationDelay: `${i * 0.2}s`}}></div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* End ERP Card */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VPulseIntro;
