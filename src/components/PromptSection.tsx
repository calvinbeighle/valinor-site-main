import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, CheckCircle, Clock } from "lucide-react";
import AutomationWalkthrough from "./AutomationWalkthrough";
// import AutomationWalkthrough from "./AutomationWalkthrough";
import { set } from "date-fns";
import ScanningEmailCard from "./walkthrough/ScanningEmail";
import { pipelines, Step } from "@/lib/pipelines";

const PromptSection = () => {
  const [prompt, setPrompt] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [walkthroughPrompt, setWalkthroughPrompt] = useState("");
  const [totalTimeSaved, setTotalTimeSaved] = useState(0);
  const [autocomplete, setAutocomplete] = useState<string | null>(null);
  const [steps, setSteps] = useState<Step[]>([]);




  const convertMinutesToDaysHoursAndMinutes = (minutes: number) => {
    const days = Math.floor(minutes / (60 * 24));
    const hours = Math.floor((minutes % (60 * 24)) / 60);
    const remainingMinutes = minutes % 60;

    return `${days > 0 ? `${days} day${days > 1 ? 's' : ''}, ` : ''}` +
      `${hours > 0 ? `${hours} hour${hours > 1 ? 's' : ''}, ` : ''}` +
      `${remainingMinutes} minute${remainingMinutes !== 1 ? 's' : ''}`;
  }

  const handleSubmit = () => {
    if (!prompt) return;

    // check if the prompt has a pipeline defined
    if (!Object.keys(pipelines).includes(prompt)) {
      setResult("❌ No automation pipeline found for this prompt. Please try a different one.");
      return;
    }

    startExampleFlow(prompt);
  };

  const startExampleFlow = (enteredPrompt: string) => {
    if (!Object.keys(pipelines).includes(enteredPrompt)) {
      return;
    }

    setTotalTimeSaved(totalTimeSaved + (pipelines[enteredPrompt].timeSaved));
    const pipeline = pipelines[enteredPrompt];
    setSteps(pipeline.steps);
    console.log("Steps:", pipeline.steps);

    setWalkthroughPrompt(enteredPrompt);
    setShowWalkthrough(true);
  }

  const handleExampleClick = (example: string) => {
    console.log("Example clicked:", example);
    startExampleFlow(example);
  };


  return (
    <>
      <div
      >
        {/* Floating particles */}
        <div className="particle-field">
          <div className="particle particle-1"></div>
          <div className="particle particle-2"></div>
          <div className="particle particle-3"></div>
          <div className="particle particle-4"></div>
          <div className="particle particle-5"></div>
        </div>

        {/* Red glow orbs */}
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
        <div className="glow-orb orb-3"></div>
      </div>

      <section id="hero" className="min-h-screen flex items-center justify-center px-6 relative z-10 bg-black overflow-hidden">
        {/* Glowing purple cloud background */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
          aria-hidden="true"
        >
          <div
            className="w-[700px] h-[400px] rounded-full bg-purple-700 opacity-40 blur-3xl pulse-bg"
            style={{
              filter: "blur(120px)",
              background: "radial-gradient(ellipse at center, #a78bfa 0%, #7c3aed 60%, transparent 100%)",
            }}
          />
        </div>

        {/* Main content */}
        <div className="text-center max-w-xl mx-auto space-y-8 text-white relative z-10">
          {/* V-PULSE branding */}
          <div className="mb-6">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-wider  mb-2 hover:text-purple-400 hover:animate-pulse transition-all duration-300 cursor-default font-sans">
              V-PULSE
            </h2>
          </div>

          {/* Main headline */}
          <h1 className="text-3xl md:text-4xl font-medium tracking-tight text-accent/80 mb-8">
            Admin work? Automated. Instantly.
          </h1>
          <h3 className="text-base md:text-lg font-semibold text-accent/90  mb-8 ">
            See how many hours you're losing to manual work — and what you could gain back with V-PULSE
          </h3>
          {/* Interactive prompt */}
          <div className="space-y-6">
            <div className="flex gap-3 w-full">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="e.g. Automate sales contract extraction and planning"
                  value={prompt}
                  onChange={(e) => {
                    const value = e.target.value;
                    setPrompt(value);
                    if (value.length >= 3) {
                      const match = Object.keys(pipelines).find((ex) =>
                        ex.toLowerCase().startsWith(value.toLowerCase())
                      );
                      setAutocomplete(match && match !== value ? match : null);
                    } else {
                      setAutocomplete(null);
                    }
                  }}
                  onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                  onKeyDown={(e) => {
                    if (e.key === "Tab" && autocomplete) {
                      e.preventDefault();
                      setPrompt(autocomplete);
                      setAutocomplete(null);
                    }
                  }}
                  className="h-12 text-sm px-4 rounded-lg border border-primary/30 focus:border-primary/70 focus:shadow-lg focus:outline-none focus:ring-0 outline-none ring-0 transition-all duration-300 w-full bg-[#181624] text-white placeholder:text-white/60 shadow-md shadow-primary/5"
                  autoComplete="off"
                  spellCheck={false}
                  style={{
                    background: "#181624",
                    color: "#fff",
                    position: "relative",
                  }}
                />
                {autocomplete && prompt && autocomplete.toLowerCase().startsWith(prompt.toLowerCase()) && (
                  <span
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-primary/40 pointer-events-none select-none"
                    style={{
                      fontFamily: "inherit",
                      whiteSpace: "nowrap",
                      // Make sure the overlay is above the input text
                      zIndex: 20,
                      pointerEvents: "none",
                    }}
                  >
                    <span className="invisible">{prompt}</span>
                    <span className="text-neutral-400">{autocomplete.slice(prompt.length)}</span>
                  </span>
                )}
              </div>
              <Button
                onClick={handleSubmit}
                disabled={!prompt || isProcessing}
                className="bg-primary text-white hover:bg-primary/80 px-4 h-12 rounded-lg shadow-lg hover:shadow-primary/30 hover:shadow-[0_0_16px_4px_theme(colors.primary)] transition-all duration-300"
              >
                {isProcessing ? (
                  <Clock className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </div>

            <div className=" flex-col items-center justify-center gap-4">
              <h3 className=" font-semibold text-lg">Total time saved with V-PULSE</h3>
              <p>{convertMinutesToDaysHoursAndMinutes(totalTimeSaved)}</p>
            </div>

            {/* Example prompts */}
            <div className="space-y-3">
              <p className="text-xs ">Try one of these:</p>
              <div className="flex flex-wrap justify-center gap-3">
                {Object.keys(pipelines).slice(0,7).map((example) => (
                  <Button
                    key={example}
                    variant="outline"
                    size="sm"
                    onClick={() => handleExampleClick(example)}
                    className="text-xs text-white border-primary bg-[#181624] hover:bg-primary/20 hover:text-white hover:border-primary/80 rounded-full px-3 py-1.5 h-auto backdrop-blur-sm transition-all duration-300 hover:shadow-md hover:shadow-primary/20 hover:shadow-[0_0_12px_2px_theme(colors.primary)]"
                  >
                    {example}
                  </Button>
                ))}
              </div>
            </div>

            {/* Processing animation */}
            {isProcessing && (
              <div className="flex items-center justify-center gap-3 p-4 bg-black/20 rounded-lg border border-white/20 backdrop-blur-md">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
                  <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
                </div>
                <span className="text-white/80 text-sm">Processing...</span>
              </div>
            )}

            {/* Result */}
            {result && (
              <div className="space-y-3 p-4 bg-primary/10 rounded-lg border border-primary/30 animate-fade-in-up backdrop-blur-md shadow-lg shadow-primary/10">
                <div className="flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  <span className="font-medium text-primary text-sm">Complete</span>
                </div>
                <p className="text-neutral-200 text-sm leading-relaxed">{result}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Automation Walkthrough Modal */}
      <AutomationWalkthrough
        isOpen={showWalkthrough}
        onClose={() => setShowWalkthrough(false)}
        prompt={walkthroughPrompt}
        steps={steps}
      />
    </>
  );
};

export default PromptSection;
