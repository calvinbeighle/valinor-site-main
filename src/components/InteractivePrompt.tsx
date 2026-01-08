import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Send, CheckCircle, Clock } from "lucide-react";
import AutomationWalkthrough from "./AutomationWalkthrough";

const InteractivePrompt = () => {
  const [prompt, setPrompt] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [walkthroughPrompt, setWalkthroughPrompt] = useState("");

  const examplePrompts = [
    "Raise PO from supplier email",
    "Fill compliance docs from emissions data", 
    "Process invoice approval workflow",
    "Update SAP from vendor communication"
  ];

  const handleSubmit = () => {
    if (!prompt) return;
    
    setIsProcessing(true);
    setResult(null);
    
    // Simulate processing
    setTimeout(() => {
      setIsProcessing(false);
      setResult(`✅ PO created in SAP. Vendor flagged for review due to missing contract ID. Compliance team notified. Execution time: 0.3 seconds.`);
    }, 2500);
  };

  const handleExampleClick = (example: string) => {
    if (example === "Raise PO from supplier email" || 
        example === "Fill compliance docs from emissions data" || 
        example === "Process invoice approval workflow" ||
        example === "Update SAP from vendor communication") {
      setWalkthroughPrompt(example);
      setShowWalkthrough(true);
    } else {
      setPrompt(example);
    }
  };

  return (
    <>
      <section id="interactive-prompt" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              See Valinor <span className="text-gradient">in Action</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Enter any administrative task and watch how Valinor automates it end-to-end
            </p>
          </div>

          <Card className="automation-card p-10 red-glow">
            <div className="space-y-8">
              {/* Input section */}
              <div className="flex gap-6">
                <Input
                  placeholder="Describe an admin task (e.g., 'Raise PO from supplier email')"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="interactive-input flex-1 h-14 text-lg px-6 rounded-xl"
                  onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                />
                <Button 
                  onClick={handleSubmit}
                  disabled={!prompt || isProcessing}
                  className="bg-primary hover:bg-primary/90 px-8 h-14 rounded-xl"
                >
                  {isProcessing ? (
                    <Clock className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </Button>
              </div>

              {/* Example prompts */}
              <div className="flex flex-wrap gap-3">
                <span className="text-sm text-white/50 flex items-center">Try:</span>
                {examplePrompts.map((example) => (
                  <Button
                    key={example}
                    variant="outline"
                    size="sm"
                    onClick={() => handleExampleClick(example)}
                    className="text-sm border-white/20 hover:border-primary/50 hover:bg-primary/10 text-white/80"
                  >
                    {example}
                  </Button>
                ))}
              </div>

              {/* Processing animation */}
              {isProcessing && (
                <div className="flex items-center gap-4 p-6 bg-card/30 rounded-xl border border-primary/20">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
                  </div>
                  <span className="text-white/70 typing-animation">Valinor is processing your request</span>
                </div>
              )}

              {/* Result */}
              {result && (
                <div className="space-y-4 p-6 bg-primary/10 rounded-xl border border-primary/30 animate-fade-in-up">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-primary" />
                    <span className="font-semibold text-primary text-lg">Automation Complete</span>
                  </div>
                  <p className="text-white/90 leading-relaxed text-lg">{result}</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </section>

      {/* Automation Walkthrough Modal */}
      <AutomationWalkthrough
        isOpen={showWalkthrough}
        onClose={() => setShowWalkthrough(false)}
        prompt={walkthroughPrompt}
      />
    </>
  );
};

export default InteractivePrompt;
