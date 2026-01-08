import { useState } from "react";
import WalkthroughHeader from "./walkthrough/WalkthroughHeader";
import { Step } from "@/lib/pipelines";
import WalkthroughProgress from "./walkthrough/WalkthroughProgress";
import WalkthroughCard from "./walkthrough/WalkthroughCard";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { set } from "date-fns";


interface AutomationWalkthrough2Props {
    isOpen: boolean;
    onClose: () => void;
    prompt: string;
    steps: Step[]
}

const AutomationWalkthrough: React.FC<AutomationWalkthrough2Props> = ({ isOpen, onClose, prompt, steps }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isPaused, setIsPaused] = useState(false);


    const StepComponent = steps[currentStep]?.component;
    const stepProps = steps[currentStep]?.props || {};

    const handleNext = () => {
        setCurrentStep(currentStep + 1);
    }
    const handleBack = () => {
        setCurrentStep(currentStep - 1);
    }
    const handlePause = () => {
        setIsPaused(true);
    }
    const onStepComplete = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        }
    }

    const onRunAgain = () => {
        setIsPaused(false);
        setCurrentStep(0);
    }

    const handlePlay = () => {
        setIsPaused(false);
    }

    const handleClose = () => {
        setIsPaused(false);
        setCurrentStep(0);
        onClose();
    }

    if (!isOpen) {
        return null;
    }

    return (
        <Dialog open={isOpen} >
            <DialogContent
                className="
                    max-w-4xl min-h-[400px] max-h-[100vh] scrollbar-hide
                    flex flex-col items-start pt-4
                    bg-secondary border border-primary/20 select-none
                    overflow-y-auto
                "
            >
                <div className="relative w-full mx-auto">

                    <WalkthroughHeader
                        prompt={prompt}
                        currentStep={currentStep}
                        totalSteps={steps.length}
                        isCompleted={false}
                        onNext={handleNext}
                        onPause={handlePause}
                        onClose={handleClose}
                        onPlay={handlePlay}
                        isPaused={isPaused}
                        onBack={handleBack}

                    />

                    <WalkthroughProgress
                        currentStep={currentStep}
                        totalSteps={steps.length}
                    />
                    <WalkthroughCard
                        currentIndex={currentStep}
                        props={stepProps}
                        component={StepComponent}
                        showCard={true}
                        isLastStep={currentStep === steps.length - 1}
                        isPaused={isPaused}
                        duration={steps[currentStep]?.duration || 0}
                        onStepComplete={onStepComplete}
                        onRunAgain={onRunAgain}
                        onClose={handleClose}
                    />

                </div>
            </DialogContent>
        </Dialog>
    );
}

export default AutomationWalkthrough;