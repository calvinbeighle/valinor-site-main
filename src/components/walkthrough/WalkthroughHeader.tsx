import { Button } from "@/components/ui/button";
import { X, SkipForward, Pause, Play } from "lucide-react";

interface WalkthroughHeaderProps {
  prompt: string;
  currentStep: number;
  totalSteps: number;
  isCompleted: boolean;
  isPaused: boolean;
  onNext: () => void;
  onBack: () => void;
  onPause: () => void;
  onClose: () => void;
  onPlay?: () => void;
}

const WalkthroughHeader = ({
  prompt,
  currentStep,
  totalSteps,
  isCompleted,
  isPaused,
  onNext,
  onBack,
  onPause,
  onClose,
  onPlay
}: WalkthroughHeaderProps) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div className="min-w-0">
        <h2 className="text-2xl font-bold text-white mb-1 truncate">V-PULSE in Action</h2>
        <p className="text-white/70 truncate">Automating: "{prompt}"</p>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <Button
          onClick={onBack}
          disabled={currentStep === 0 || isCompleted}
          variant="outline"
          size="sm"
          className="border-white/20 hover:border-primary/50 hover:bg-primary select-none"
        >
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={currentStep >= totalSteps - 1 || isCompleted}
          variant="outline"
          size="sm"
          className="border-white/20 hover:border-primary/50 hover:bg-primary select-none"
        >
          Next
        </Button>
        {isPaused ? (
          <Button
            size="sm"
            onClick={onPlay}
            className="select-none"
          >
            <Play className="w-4 h-4 mr-1" />
            Play
          </Button>
        ) : (
          <Button
            onClick={onPause}
            disabled={isCompleted}
            size="sm"
            className="select-none"
          >
            <Pause className="w-4 h-4 mr-1" />
            Pause
          </Button>
        )}
        <Button
          onClick={onClose}
          variant="ghost"
          size="sm"
          className="text-white/80 hover:text-white hover:bg-white/10"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

export default WalkthroughHeader;
