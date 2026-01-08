import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import WorkflowModal from './WorkflowModal';
import { Anchor, Beaker, Car, Calendar } from 'lucide-react';
import AutomationWalkthrough from "../AutomationWalkthrough";
import { pipelines, Step } from "@/lib/pipelines";
import { set } from 'date-fns';

interface UseCase {
  id: string;
  title: string;
  industry: string;
  problem: string;
  icon: React.ElementType;
  color: string;
  prompt: string;
}

const useCases: UseCase[] = [
  {
    id: 'maritime-port',
    title: 'Port Call Document Handling',
    industry: 'Maritime',
    problem: 'Manual processing of port arrival documents creates delays and compliance risks.',
    icon: Anchor,
    color: 'text-blue-400',
    prompt: "Automate port call document handling"
  },
  {
    id: 'pharma-sds',
    title: 'SDS Compliance Distribution',
    industry: 'Pharma',
    problem: 'Safety Data Sheets require manual distribution to multiple teams and systems.',
    icon: Beaker,
    color: 'text-emerald-400',
    prompt: "Automate SDS distribution and compliance tracking",
  },
  {
    id: 'automotive-stock',
    title: 'Safety Stock Update',
    industry: 'Automotive',
    problem: 'Critical inventory levels need real-time updates across production systems.',
    icon: Car,
    color: 'text-indigo-400',
    prompt: "Automate safety stock updates"
  },
  {
    id: 'maritime-tug',
    title: 'Tug Scheduling from Contract Parsing',
    industry: 'Maritime',
    problem: 'Contract documents require manual review to schedule tugboat services.',
    icon: Calendar,
    color: 'text-blue-400',
    prompt: "Automate sales contract extraction and planning"
  }
];

const RealWorkflowsSection = () => {
  const [selectedUseCase, setSelectedUseCase] = useState<string | null>(null);
  // const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [walkthroughPrompt, setWalkthroughPrompt] = useState('');
  const [steps, setSteps] = useState<Step[] | undefined>([]);

  const handleUseCaseClick = (useCase: UseCase) => {
    console.log(`Use case clicked: ${useCase}`);

    setWalkthroughPrompt(useCase.prompt);
    setSteps(pipelines[useCase.prompt].steps || []);
    setShowWalkthrough(true);
  };

  const closeModal = () => {
    setSelectedUseCase(null);
  };

  return (
    <section className="py-20 section-primary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            Real Workflows, Really Automated
          </h2>
          <p className="text-xl text-readable max-w-3xl mx-auto">
            See how V•PULSE transforms complex business processes across industries with intelligent automation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {useCases.map((useCase) => (
            <Card
              key={useCase.id}
              className="animated-gradient-card bg-gradient-to-br from-[#18181b] via-[#18181b] to-purple-900 border border-primary/30 cursor-pointer transition-transform duration-300 hover:scale-105"
              onMouseEnter={() => { }}
              onMouseLeave={() => { }}
              onClick={() => handleUseCaseClick(useCase)}
            >
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-secondary  flex items-center justify-center transition-transform duration-300">
                    <useCase.icon className={`w-8 h-8 ${useCase.color}`} />
                  </div>
                </div>
                <CardTitle className="text-lg font-bold text-strong mb-2">
                  {useCase.title}
                </CardTitle>
                <div
                  className="inline-block px-4 py-1.5  text-accent text-sm font-extrabold rounded-full tracking-wider uppercase transition-all duration-200"
                  style={{
                    letterSpacing: "0.08em",
                  }}
                >
                  {useCase.industry}
                </div>
              </CardHeader>
              <CardContent className="text-center">
                <CardDescription className="text-readable text-accent/60 mb-6 leading-relaxed">
                  {useCase.problem}
                </CardDescription>
                <Button
                  variant="outline"
                  className="w-full bg-transparent border-accent hover:bg-black/60 text-accent transition-all duration-300"
                >
                  See How It Works
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Automation Walkthrough Modal as Dialog */}

        <AutomationWalkthrough
          isOpen={showWalkthrough}
          onClose={() => setShowWalkthrough(false)}
          prompt={walkthroughPrompt}
          steps={steps}
        />

      </div>
    </section>
  );
};

export default RealWorkflowsSection;
