interface ProcessingAnimationProps {
  isVisible: boolean;
}

const ProcessingAnimation = ({ isVisible }: ProcessingAnimationProps) => {
  return (
    <>
      {isVisible && (
        <div className="flex items-center justify-center w-full gap-x-2">
          <div className="flex gap-1 items-center transition-all duration-500 h-5">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: "0.2s" }} />
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: "0.4s" }} />
          </div>
          <span className="text-accent text-sm">Processing...</span>
        </div>
      )}
      </>
  );
};

export default ProcessingAnimation;
