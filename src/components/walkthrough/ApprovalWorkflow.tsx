import { CheckCircle, Clock } from 'lucide-react';
import React, { useEffect, useState } from 'react';

interface ApprovalWorkflowProps {
    officers: string[];
}

const ApprovalWorkflow: React.FC<ApprovalWorkflowProps> = ({ officers }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (currentIndex < officers.length) {
            const timer = setTimeout(() => {
                setCurrentIndex((prev) => prev + 1);
            }, 900);
            return () => clearTimeout(timer);
        }
    }, [currentIndex, officers.length]);

    return (
        <div>
            <div className="flex flex-col gap-y-8"> {/* Increased vertical gap */}
                {/* Title and icon: left-aligned */}
                <div className="flex gap-x-4 items-center py-2"> {/* More horizontal gap and vertical padding */}
                    <div className='bg-secondary rounded-full h-12 w-12 flex items-center justify-center'>
                        <CheckCircle className="text-primary h-6 w-6" />
                    </div>
                    <h1 className="font-bold">Routing for Compliance Approval</h1>
                </div>
                {/* Centered content below */}
                <div className="flex flex-col items-center w-full gap-y-6 py-2"> {/* More vertical gap and padding */}
                    <p className="text-center max-w-xl py-2">
                        Approvals are being routed to compliance officers for digital sign-off.
                    </p>
                    <div className="rounded-lg p-6 border border-white/10 w-full max-w-md mx-auto my-2">
                        <div className="text-sm mb-4 font-semibold text-center">Sending Progress:</div>
                        <ul className="space-y-3">
                            {officers.map((officer, idx) => (
                                <li
                                    key={officer}
                                    className={`flex items-center gap-x-2 text-sm ${
                                        idx < currentIndex
                                            ? 'text-green-600'
                                            : idx === currentIndex
                                            ? 'font-bold text-blue-500'
                                            : 'text-gray-400'
                                    }`}
                                >
                                    {idx < currentIndex && <CheckCircle className="h-4 w-4 text-green-500" />}
                                    {idx === currentIndex && currentIndex < officers.length && <Clock className="h-4 w-4 animate-pulse text-blue-500" />}
                                    {idx > currentIndex && <span>•</span>}
                                    <span>{officer}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="text-xs italic pb-6 pt-2 text-center">
                        {currentIndex < officers.length
                            ? `Awaiting digital sign-off from ${officers[currentIndex]}…`
                            : 'All compliance officers have approved.'}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApprovalWorkflow;