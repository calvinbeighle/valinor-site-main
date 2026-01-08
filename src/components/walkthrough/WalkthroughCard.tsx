import { Card } from "@/components/ui/card";
import ProcessingAnimation from "./ProcessingAnimation";
import { useEffect, useRef, useState } from "react";

interface WalkthroughCardProps {
  props: any;
  duration?: number;
  component: React.FC<any>;
  showCard: boolean;
  currentIndex: number;
  isLastStep?: boolean;
  isPaused: boolean;
  onStepComplete: () => void; 
  onRunAgain: () => void;
  onClose: () => void;
}

const WalkthroughCard = ({
  props,
  component,
  currentIndex,
  showCard,
  isLastStep,
  isPaused,
  duration = 3000,
  onStepComplete,
  onRunAgain,
  onClose
}: WalkthroughCardProps) => {
  const StepComponent = component;
  const stepProps = props || {};

  const [isProcessing, setIsProcessing] = useState(true);
  const [remaining, setRemaining] = useState(duration);
  const [fadeOut, setFadeOut] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startTimeRef = useRef<number | null>(null);

  // Start or resume the timeout
  useEffect(() => {
    if (!isPaused && remaining > 0) {
      startTimeRef.current = Date.now();
      timeoutRef.current = setTimeout(() => {
        setRemaining(0);
        if (onStepComplete) onStepComplete();
      }, remaining); // <-- use remaining, not duration!
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isPaused, remaining, onStepComplete]);

  // Pause logic
  useEffect(() => {
    if (isPaused && timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      if (startTimeRef.current) {
        setRemaining((prev) => prev - (Date.now() - startTimeRef.current!));
      }
    }
  }, [isPaused]);

  // Reset the timer and set isProcessing after currentIndex changes
  useEffect(() => {
    setRemaining(duration);
    setIsProcessing(false);
    const processingTimeout = setTimeout(() => {
      setIsProcessing(true);
    }, 200);

    return () => {
      clearTimeout(processingTimeout);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentIndex, duration]);

  // Fade in logic: when currentIndex changes, start at opacity-0 and fade in
  useEffect(() => {
    setFadeOut(false);
    setFadeIn(false);
    const fadeInTimeout = setTimeout(() => setFadeIn(true), 10); // allow DOM to render at opacity-0 first
    return () => clearTimeout(fadeInTimeout);
  }, [currentIndex]);

  // Fade out logic (unchanged)
  useEffect(() => {
    if (!isLastStep && remaining > 0 && !isPaused) {
      const fadeTimeout = setTimeout(() => {
        setFadeOut(true);
      }, Math.max(0, remaining - 400));
      return () => clearTimeout(fadeTimeout);
    }
  }, [remaining, isPaused, isLastStep]);

  return (
    <div
      className={`transition-all duration-500 ease-out transform scrollbar-hide ${showCard
        ? "opacity-100 translate-y-0 scale-100"
        : "opacity-0 translate-y-8 scale-95"
        } `}
    >
      <Card className=" bg-transparent h-auto min-h-[30rem] max-h-[30rem] sm:min-h-[28rem] md:min-h-[32rem] lg:min-h-[40rem] backdrop-blur-md p-4 sm:p-8 shadow-2xl shadow-primary/10 flex flex-col justify-between ">
        <div className="max-h-[65rem] ">
          {StepComponent && (
            <div
              key={currentIndex}
              className={`
                transition-opacity duration-1000
                ${fadeIn && !fadeOut ? "opacity-100" : "opacity-0"}
                ${fadeOut ? "opacity-0" : ""}
              `}
            >
              <StepComponent
                isPaused={isPaused}
                {...stepProps}
                onChooseAnotherFlow={() => { }}
                onRunAgain={onRunAgain}
                onClose={onClose} />
            </div>
          )}
        </div>
        <div className="hidden lg:block">
          <ProcessingAnimation isVisible={isProcessing && !isLastStep && !isPaused} />
        </div>
      </Card>
    </div>
  );
};

export default WalkthroughCard;
