
interface WalkthroughProgressProps {
  currentStep: number;
  totalSteps: number;
}

const WalkthroughProgress = ({ currentStep, totalSteps }: WalkthroughProgressProps) => {
  return (
    <div className="mb-8">
      <div className="flex justify-between text-sm text-white/60 mb-2">
        <span>Step {currentStep + 1} of {totalSteps}</span>
        <span>{Math.round(((currentStep + 1) / totalSteps) * 100)}% complete</span>
      </div>
      <div className="w-full bg-white/10 rounded-full h-2">
        <div 
          className="bg-primary h-2 rounded-full transition-all duration-500"
          style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default WalkthroughProgress;
