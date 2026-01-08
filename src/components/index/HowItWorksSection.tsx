import React from 'react';
import { Target, Link, Rocket } from 'lucide-react';

const HowItWorksSection = () => {
    const steps = [
        {
            icon: Target,
            title: "Acme Manufacturing",
            name: "Sarah T.",
            description: "Valinor transformed our operations. We saw a 50% reduction in manual work and our team is happier and more productive",
            color: "text-primary-blue",
            bgColor: "bg-primary-blue/15",
            borderColor: "border-primary-blue/40",
            link: "/results"
        },
        {
            icon: Link,
            title: "Global Logistics",
            name: "James L.",
            description: "Implementation was fast and painless. We saw ROI in the first week and our processes are now truly real-time.",
            color: "text-primary-blue",
            bgColor: "bg-primary-blue/15",
            borderColor: "border-primary-blue/40",
            link: "/how-it-works"
        },
        {
            icon: Rocket,
            title: "TechNova",
            name: "Priya S.",
            description: "The integration with our ERP was seamless. Valinor's automation and insights have been a game changer for our business.",
            color: "text-deep-blue",
            bgColor: "bg-deep-blue/15",
            borderColor: "border-deep-blue/40",
            link: "/pricing"
        }
    ];

    return (
        <section id="how-it-works" className="py-20 section-accent">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-black text-navy mb-4">
                        PROVEN RESULTS
                    </h2>
                    <p className="text-xl text-grey-blue max-w-3xl mx-auto font-bold">
                        Teams have saved 1000's of hours with V-PULSE — learn more about our success stories.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8 relative">
                        {/* Enhanced connection lines for desktop */}
                        <div className="hidden md:block absolute top-20 left-1/3 right-1/3 h-2 rounded-full shadow-md"></div>

                        {steps.map((step, index) => (
                            <div
                                key={index}
                                className="relative group focus:outline-none"
                                tabIndex={0}
                            >
                                <div className={`impact-card rounded-xl p-8 relative z-10 bg-card transition-transform duration-300 hover:scale-105 hover:shadow-2xl flex flex-col h-full min-h-[280px] border-3 ${step.borderColor} group-hover:glow-primary`}>
                                    <div className="text-center space-y-6 flex flex-col flex-1">
                                        <div className={`w-16 h-16 rounded-full ${step.bgColor} border-3 ${step.borderColor} flex items-center justify-center mx-auto relative shadow-lg`}>
                                            <step.icon className={`h-8 w-8 text-primary`} />
                                        </div>
                                        <div className="flex-1 flex flex-col">
                                            <h2>{step.name}</h2>
                                            <h3 className="text-xl text-navy mb-3">
                                                {step.title}
                                            </h3>
                                            <p className="text-grey-blue leading-relaxed">
                                                &ldquo;{step.description}&rdquo;
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <div className="inline-flex items-center space-x-3 bg-card border-3 border-primary-blue/40 rounded-full px-8 py-4 shadow-lg">
                            <Rocket className="h-6 w-6 text-primary-blue" />
                            <span className="text-navy font-black text-lg">
                                Setup time: Hours, not quarters • ROI visible: Week 1
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorksSection;
