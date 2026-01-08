import { Check } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Button } from '../ui/button';

interface WalkthroughResumeProps {
    userRequest: string;
    description?: string;
    actions: string[];
    timeSavedMinutes: number;
    onRunAgain: () => void;
    onClose: () => void;
}

const boxOrder = [0, 1, 2];

const WalkthroughResume: React.FC<WalkthroughResumeProps> = ({
    userRequest,
    actions,
    timeSavedMinutes,
    onRunAgain,
    onClose
}) => {
    const [animatedBoxes, setAnimatedBoxes] = useState([false, false, false]);
    const [settledBoxes, setSettledBoxes] = useState([false, false, false]);

    useEffect(() => {
        // Animate each box in sequence
        const timers: NodeJS.Timeout[] = [];
        const settleTimers: NodeJS.Timeout[] = [];
        boxOrder.forEach((idx, i) => {
            timers.push(
                setTimeout(() => {
                    setAnimatedBoxes(prev => {
                        const next = [...prev];
                        next[idx] = true;
                        return next;
                    });
                    // After scale up, scale back down
                    settleTimers.push(
                        setTimeout(() => {
                            setSettledBoxes(prev => {
                                const next = [...prev];
                                next[idx] = true;
                                return next;
                            });
                        }, 350) // duration of scale up before scaling down
                    );
                }, 250 + i * 180)
            );
        });
        return () => {
            timers.forEach(clearTimeout);
            settleTimers.forEach(clearTimeout);
        };
    }, []);

    return (
        <div className="flex flex-col gap-y-3 w-full max-h-[65vh] sm:max-h-[90vh] px-1 sm:px-0">
            <div className="flex gap-x-2 font-bold items-center">
                <div className='bg-secondary rounded-full h-8 w-8 sm:h-12 sm:w-12 flex items-center justify-center border border-primary/20'>
                    <Check className="text-primary h-4 w-4 sm:h-6 sm:w-6" />
                </div>
                <h1 className="text-sm sm:text-2xl">Automation Complete</h1>
            </div>
            <div className="mb-2 mx-2 text-xs sm:text-base md:block hidden">
                Valinor has completed the paperwork and ensured traceability across every input. Your engineers can stay focused on development — not documentation.
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2 sm:mt-10">
                {[0, 1, 2].map((idx) => (
                    <div
                        key={idx}
                        className={`
                            rounded-lg p-1.5 sm:p-4 flex flex-col items-center border border-primary/40
                            hover:border-primary/60 transition-all duration-300
                            ${animatedBoxes[idx] && !settledBoxes[idx] ? "scale-[1.02]" : "scale-100"}
                            ${animatedBoxes[idx] ? "shadow-lg" : ""}
                            ${idx === 2 ? "sm:col-span-2" : ""}
                        `}
                    >
                        {idx === 0 && (
                            <>
                                <span className="text-accent text-base sm:text-2xl font-bold">100%</span>
                                <span className="text-accent/60 text-xs mt-1">Audit trail</span>
                            </>
                        )}
                        {idx === 1 && (
                            <>
                                <span className="text-accent text-base sm:text-2xl font-bold">0</span>
                                <span className="text-accent/60 text-xs mt-1">Manual errors</span>
                            </>
                        )}
                        {idx === 2 && (
                            <>
                                <span className="text-accent text-base sm:text-2xl font-bold">~{Math.round(timeSavedMinutes / 60) || 2} hrs</span>
                                <span className="text-accent/60 text-xs mt-1">Time saved</span>
                            </>
                        )}
                    </div>
                ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-2 justify-center mt-2 sm:mt-10 w-full overflow-visible pb-4">
                <Button className="bg-primary hover:shadow-lg text-white font-semibold hover:scale-105 transform transition-all text-xs sm:text-lg w-full sm:w-auto"
                    onClick={onRunAgain}>
                    Replay This Flow
                </Button>
                <Button className="border border-primary text-primary font-semibold hover:bg-secondary hover:text-primary hover:scale-105 transform transition-all text-xs sm:text-lg w-full sm:w-auto"
                    onClick={onClose}
                    variant='outline'>
                    Try Another Prompt
                </Button>
            </div>
        </div>
    );
};

export default WalkthroughResume;