
import { useEffect, useState } from "react";

const LoadingScreen = ({ onLoadComplete }: { onLoadComplete: () => void }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [animationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationComplete(true);
      // Wait for snap animation to complete
      setTimeout(() => {
        setIsVisible(false);
        setTimeout(onLoadComplete, 300); // Wait for fade-out
      }, 500);
    }, 1500);

    return () => clearTimeout(timer);
  }, [onLoadComplete]);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 w-screen h-screen bg-secondary flex items-center justify-center z-[9999] transition-opacity duration-300 ease-out ${!isVisible ? 'fade-out' : ''}`}>
      <div className={`logo-container `}>
        <img 
          src="/valinor_logo.png" 
          alt="Valinor Logo" 
          className={`${animationComplete ? 'w-6 h-6' : 'w-16 h-16'} animate-pulse-logo transition-all duration-500`}
        />
      </div>
    </div>
  );
};

export default LoadingScreen;
