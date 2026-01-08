
import React from 'react';
import { Clock, AlertTriangle, TrendingDown, Users } from 'lucide-react';

const ProblemSection = () => {
    const problems = [
        {
            icon: Clock,
            title: "50% of skilled employee time",
            description: "lost to admin work",
            impact: "Your best people doing their worst work"
        },
        {
            icon: AlertTriangle,
            title: "Data silos, fragmented tools",
            description: "ERP, CRM, email disconnected",
            impact: "Information trapped, decisions delayed"
        },
        {
            icon: TrendingDown,
            title: "Human errors, delays",
            description: "missed decisions daily",
            impact: "Revenue opportunities slip through cracks"
        },
        {
            icon: Users,
            title: "Admin doesn't scale",
            description: "it drags as companies grow",
            impact: "Growth becomes your biggest enemy"
        }
    ];

    return (
        <section className="py-20 section-accent">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-black text-navy mb-4">
                        Manual Admin is Undermining Revenue—
                        <span className="text-deep-blue font-black">One Hour at a Time</span>
                    </h2>
                    <p className="text-xl text-grey-blue max-w-3xl mx-auto font-bold">
                        While your team drowns in busywork, your competition is pulling ahead.
                        Every manual task is a missed opportunity.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {problems.map((problem, index) => (
                        <div key={index} className="impact-card rounded-xl p-6 border-3 border-destructive/30 hover:border-destructive/50 bg-card">
                            <div className="flex flex-col items-center text-center space-y-4">
                                <div className="w-16 h-16 rounded-full bg-destructive/15 border-3 border-destructive/40 flex items-center justify-center shadow-md">
                                    <problem.icon className="h-8 w-8 text-destructive" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-black text-navy mb-2">
                                        {problem.title}
                                    </h3>
                                    <p className="text-destructive font-bold mb-2">
                                        {problem.description}
                                    </p>
                                    <p className="text-sm text-grey-blue font-bold">
                                        {problem.impact}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <div className="inline-flex items-center space-x-3 bg-card border-3 border-warning/50 rounded-full px-8 py-4 shadow-lg">
                        <AlertTriangle className="h-6 w-6 text-warning" />
                        <span className="text-navy font-black text-lg">
                            The cost of doing nothing: €2M+ lost productivity per 100 employees annually
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProblemSection;
