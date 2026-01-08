
import React from 'react';
import { TrendingUp, Users, Shield, Mail, Clock, Award } from 'lucide-react';

const ResultsSection = () => {
    const caseStudies = [
        {
            icon: Mail,
            title: "Email Order Processing",
            result: "17 FTEs freed, €850K saved",
            description: "Automated email parsing and order entry eliminated manual processing bottlenecks",
            metrics: "1000+ emails/month processed",
            color: "border-primary-blue/30 hover:border-primary-blue/50 bg-primary-blue/5"
        },
        {
            icon: Shield,
            title: "Compliance Automation",
            result: "90% time saved, 50+ hours/month",
            description: "Regulatory reporting and compliance checks now run automatically",
            metrics: "Zero compliance violations",
            color: "border-primary-blue/30 hover:border-primary-blue/50 bg-primary-blue/5"
        },
        {
            icon: TrendingUp,
            title: "ERP Sync Fix",
            result: "0 errors, sales team fully focused",
            description: "Real-time data synchronization eliminated manual updates and errors",
            metrics: "100% data accuracy",
            color: "border-deep-blue/30 hover:border-deep-blue/50 bg-deep-blue/5"
        }
    ];

    const stats = [
        { value: "30,000", label: "hours saved/year", icon: Clock },
        { value: "90%", label: "admin time cut", icon: TrendingUp },
        { value: "1000+", label: "emails parsed/month", icon: Mail },
        { value: "€850K", label: "customer savings", icon: Award }
    ];

    return (
        <section id="results" className="py-20 section-default">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-black text-navy mb-4">
                        From Buried in Email to <span className="text-deep-blue font-black">€850K Saved</span>
                    </h2>
                    <p className="text-xl text-grey-blue max-w-3xl mx-auto font-bold">
                        Real companies, real results. See how V•Pulse transformed their operations from the inside out.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {caseStudies.map((study, index) => (
                        <div key={index} className="impact-card rounded-xl p-6 border-3 border-primary-blue/30 hover:border-primary-blue/60 bg-card">
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                    <div className="w-12 h-12 rounded-lg bg-primary-blue/15 border-2 border-primary-blue/40 flex items-center justify-center shadow-md">
                                        <study.icon className="h-6 w-6 text-primary-blue" />
                                    </div>
                                    <h3 className="text-lg font-black text-navy">
                                        {study.title}
                                    </h3>
                                </div>

                                <div className="space-y-3">
                                    <div className="stat-highlight text-primary-blue font-black text-2xl">
                                        {study.result}
                                    </div>
                                    <p className="text-grey-blue text-sm leading-relaxed font-bold">
                                        {study.description}
                                    </p>
                                    <div className="text-xs text-navy font-black bg-primary-blue/15 border-2 border-primary-blue/30 rounded-full px-4 py-2 inline-block">
                                        {study.metrics}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="section-highlight rounded-2xl p-8 shadow-xl border-3 border-primary-blue/40">
                    <div className="grid md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div key={index} className="text-center space-y-3">
                                <div className="w-12 h-12 rounded-full bg-primary-blue/15 border-3 border-primary-blue/40 flex items-center justify-center mx-auto shadow-md">
                                    <stat.icon className="h-6 w-6 text-primary-blue" />
                                </div>
                                <div className="stat-big text-primary-blue font-black">
                                    {stat.value}
                                </div>
                                <div className="text-sm text-grey-blue font-bold">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="text-center mt-12">
                    <blockquote className="text-xl italic text-navy font-black max-w-2xl mx-auto">
                        "Valinor didn't just automate our processes—it gave us our time back to innovate and grow."
                    </blockquote>
                    <div className="mt-4 text-grey-blue font-bold">
                        — Operations Director, Fortune 500 Manufacturing
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ResultsSection;
