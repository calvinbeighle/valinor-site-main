
import React from 'react';
import { Database, Wrench, Zap, Shield } from 'lucide-react';

const WhyValinorSection = () => {
    const benefits = [
        {
            icon: Database,
            title: "Deep ERP integration",
            description: "Not shallow overlays—we work within your system's core",
            detail: "Direct database connections, not API limitations"
        },
        {
            icon: Wrench,
            title: "Low-maintenance, no IT burden",
            description: "Self-managing automation that just works",
            detail: "No dedicated IT resources needed"
        },
        {
            icon: Zap,
            title: "Fast setup, fast ROI",
            description: "Weeks, not quarters to see real results",
            detail: "ROI visible within the first month"
        },
        {
            icon: Shield,
            title: "Enterprise-ready privacy + security",
            description: "Bank-level encryption, compliance certified",
            detail: "SOC 2, GDPR, ISO 27001 compliant"
        }
    ];

    return (
        <section id="why-valinor" className="py-20 section-accent">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-black text-navy mb-4">
                        Built to Scale. <span className="text-primary-blue font-black">Designed to Fit.</span>
                    </h2>
                    <p className="text-xl text-grey-blue max-w-3xl mx-auto mb-8 font-bold">
                        While others force you to adapt to their tools, we adapt to your business.
                        Seamless integration that grows with you.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="impact-card rounded-xl p-6 hover:border-primary-blue/60 group bg-card border-3 border-primary-blue/30">
                            <div className="space-y-4">
                                <div className="w-14 h-14 rounded-lg bg-primary-blue/15 border-3 border-primary-blue/40 flex items-center justify-center group-hover:bg-primary-blue/25 transition-colors shadow-md">
                                    <benefit.icon className="h-7 w-7 text-primary-blue" />
                                </div>

                                <div>
                                    <h3 className="text-lg font-black text-navy mb-2">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-grey-blue text-sm mb-3 leading-relaxed font-bold">
                                        {benefit.description}
                                    </p>
                                    <div className="text-xs text-primary-blue font-black">
                                        {benefit.detail}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="section-highlight rounded-2xl p-8 border-3 border-primary-blue/40 shadow-xl">
                    <div className="text-center space-y-6">
                        <div className="max-w-3xl mx-auto">
                            <blockquote className="text-2xl font-black text-navy leading-relaxed">
                                "Your ERP is the brain. Valinor is the hands and legs that move your company along."
                            </blockquote>
                        </div>

                        <div className="flex flex-wrap justify-center gap-8 text-sm text-grey-blue">
                            <div className="flex items-center space-x-2">
                                <div className="w-3 h-3 bg-primary-blue rounded-full shadow-sm"></div>
                                <span className="font-bold">No system replacement needed</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="w-3 h-3 bg-primary-blue rounded-full shadow-sm"></div>
                                <span className="font-bold">Works with existing workflows</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="w-3 h-3 bg-primary-blue rounded-full shadow-sm"></div>
                                <span className="font-bold">Scales with your growth</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyValinorSection;
