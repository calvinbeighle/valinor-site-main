
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Coffee, Check, Mail, FolderOpen, MessageSquare, Play, ArrowRight } from 'lucide-react';

const SetupSection = () => {
    const [coffeeProgress, setCoffeeProgress] = useState(0);
    const [activeStep, setActiveStep] = useState(0);

    const steps = [
        {
            icon: Mail,
            title: "Connect to Your Core Systems",
            description: "Our team connects V-PULSE to your core systems like SAP (ERP) and Salesforce (CRM), so it can extract critical business data and route it into the right workflows — without disrupting your existing setup.",
            visual: "OAuth login screen → inbox connected"
        },
        {
            icon: FolderOpen,
            title: "Connect to Your Productivity & Storage Tools",
            description: "We integrate V-PULSE with your tools like Excel, Word, PDF, PowerPoint, Google Drive, and SharePoint. It pulls unstructured data, converts it into structured formats, and auto-fills key documents across your business.",
            visual: "PDF of a PO → parsed with floating data labels"
        },
        {
            icon: MessageSquare,
            title: "Connect to Your Communication Tools",
            description: "We link V-PULSE directly to your communication channels — email, Slack, and Microsoft Teams — so it can extract key details from conversations and route them to the right stakeholders or systems in real time.",
            visual: "Teams chat showing an approval message"
        },
        {
            icon: Play,
            title: "Run Your First Task",
            description: "Once connected, V-PULSE works in the background to detect when a task needs to be done — like processing an invoice or internal request — then automatically extracts the data, fills in the required fields, completes the task, and routes it for approval.",
            visual: "Automation flow: upload → match → route → approve"
        }
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCoffeeProgress(prev => {
                const newProgress = (prev + 1) % 101;
                if (newProgress % 25 === 0) {
                    setActiveStep(Math.floor(newProgress / 25) % 4);
                }
                return newProgress;
            });
        }, 100);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-20 section-default">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column - Text Content */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <div className="flex items-center space-x-3 mb-6">
                                <Coffee className="h-8 w-8 text-white" />
                                <span className="text-lg font-bold ">Setup That's Faster Than Brewing a Coffee</span>
                            </div>

                            <h2 className="text-3xl md:text-4xl font-black text-strong leading-tight">
                                Get started in less time than it takes to{' '}
                                <span className="text-accent/80">brew your coffee</span>
                            </h2>

                            <p className="text-accent text-xl font-semibold">
                                Valinor integrates with your existing tools in under 10 minutes.
                            </p>
                        </div>

                        <div className="space-y-6">
                            {steps.map((step, index) => (
                                <div
                                    key={index}
                                    className={`flex items-start space-x-4 p-4 rounded-xl transition-all duration-300 ${activeStep === index
                                            ? 'bg-accent/15 border-2 border-primary/40 shadow-md'
                                            : 'bg-card border border-primary/20 hover:bg-muted/50'
                                        }`}
                                >
                                    <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${activeStep === index
                                            ? 'bg-accent text-white'
                                            : 'bg-muted text-readable'
                                        }`}>
                                        {activeStep > index ? (
                                            <Check className="h-6 w-6 text-primary" />
                                        ) : (
                                            <step.icon className="h-6 w-6 text-primary" />
                                        )}
                                    </div>

                                    <div className="space-y-1 flex-1">
                                        <h3 className="text-lg font-black text-strong">
                                            {step.title}
                                        </h3>
                                        <p className="text-readable font-semibold text-sm text-accent/60 text-opacity-60">
                                            {step.description}
                                        </p>
                                    </div>

                                    <div className="text-sm text-subtle font-medium">
                                        {index + 1}min
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Button size="lg" className="text-white text-lg px-8 py-6 group font-bold shadow-lg">
                                Try the Pilot
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold">
                                See It In Action
                            </Button>
                        </div>
                    </div>

                    {/* Right Column - Visual Content */}
                    <div className="relative">
                        <div className="impact-card rounded-2xl p-8 shadow-xl bg-card">
                            {/* Coffee Timer Progress */}
                            <div className="mb-8">
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center space-x-2">
                                        <Coffee className="h-5 w-5 text-accent" />
                                        <span className="text-sm font-bold text-strong">Coffee Timer</span>
                                    </div>
                                    <span className="text-sm font-bold text-accent">{coffeeProgress}%</span>
                                </div>
                                <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-primary to-purple-900 transition-all duration-300 ease-out rounded-full"
                                        style={{ width: `${coffeeProgress}%` }}
                                    ></div>
                                </div>
                            </div>

                            {/* Step Visualization */}
                            <div className="space-y-6">
                                <div className="text-center">
                                    <h3 className="text-lg font-bold text-strong mb-4">
                                        Step {activeStep + 1}: {steps[activeStep].title}
                                    </h3>
                                </div>

                                {/* Visual Mockups */}
                                <div className="space-y-4">
                                    {activeStep === 0 && (
                                        <div className="bg-black border-2 border-accent/30 rounded-lg p-6 text-center">
                                            <Mail className="h-12 w-12 text-accent mx-auto mb-3" />
                                            <div className="text-sm text-readable font-bold">OAuth Login Screen</div>
                                            <div className="text-xs text-subtle mt-1">→ Inbox Connected ✓</div>
                                        </div>
                                    )}

                                    {activeStep === 1 && (
                                        <div className="bg-black border-2 border-accent/30 rounded-lg p-6 text-center">
                                            <FolderOpen className="h-12 w-12 text-accent mx-auto mb-3" />
                                            <div className="text-sm text-readable font-bold">PDF Upload</div>
                                            <div className="text-xs text-subtle mt-1">→ Auto-extracted Fields ✓</div>
                                        </div>
                                    )}

                                    {activeStep === 2 && (
                                        <div className="bg-black border-2 border-accent/30 rounded-lg p-6 text-center">
                                            <MessageSquare className="h-12 w-12 text-accent mx-auto mb-3" />
                                            <div className="text-sm text-readable font-bold">Teams Integration</div>
                                            <div className="text-xs text-subtle mt-1">→ First Message Sent ✓</div>
                                        </div>
                                    )}

                                    {activeStep === 3 && (
                                        <div className="bg-black border-2 border-accent/30 rounded-lg p-6 text-center">
                                            <Play className="h-12 w-12 text-accent mx-auto mb-3" />
                                            <div className="text-sm text-readable font-bold">Live Automation</div>
                                            <div className="text-xs text-subtle mt-1">→ Full Flow Complete ✓</div>
                                        </div>
                                    )}
                                </div>

                                {/* Flow Animation */}
                                <div className="flex items-center justify-center space-x-2 pt-4">
                                    <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                                    <div className="w-8 h-1 bg-accent/40 rounded-full"></div>
                                    <div className="w-3 h-3 bg-accent/60 rounded-full"></div>
                                    <div className="w-8 h-1 bg-accent/40 rounded-full"></div>
                                    <div className="w-3 h-3 bg-accent/30 rounded-full"></div>
                                </div>
                            </div>

                            <div className="text-center mt-6">
                                <div className="inline-flex items-center space-x-2 bg-accent/15 px-4 py-2 rounded-full border border-accent/30">
                                    <Check className="h-4 w-4 text-accent" />
                                    <span className="text-sm font-bold text-accent">Setup Complete!</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SetupSection;
