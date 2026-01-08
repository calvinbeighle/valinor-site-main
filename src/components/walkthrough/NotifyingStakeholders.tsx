import { Bell } from 'lucide-react';
import React, { useEffect, useState } from 'react';

interface StakeholderNotificationCardProps {
    emails: string[];
}

const StakeholderNotificationCard: React.FC<StakeholderNotificationCardProps> = ({
    emails,
}) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [step, setStep] = useState<'emails' | 'slack'>('emails');
    const [collapse, setCollapse] = useState(false);
    const [slackComplete, setSlackComplete] = useState(false);
    const [start, setStart] = useState(false);

    // Add a pause before starting the email animation
    useEffect(() => {
        const pauseTimer = setTimeout(() => setStart(true), 700); // 700ms pause, adjust as needed
        return () => clearTimeout(pauseTimer);
    }, []);

    useEffect(() => {
        if (!start) return;
        if (step === 'emails' && currentIndex < emails.length) {
            const timer = setTimeout(() => {
                setCurrentIndex((prev) => prev + 1);
            }, 500);
            return () => clearTimeout(timer);
        }
        if (step === 'emails' && currentIndex === emails.length) {
            // Wait a moment, then collapse
            const collapseTimer = setTimeout(() => setCollapse(true), 700);
            // After collapse animation, move to Slack step
            const slackTimer = setTimeout(() => setStep('slack'), 1400);
            return () => {
                clearTimeout(collapseTimer);
                clearTimeout(slackTimer);
            };
        }
    }, [currentIndex, emails.length, step, start]);

    // Animate Slack completion after 1.5s of showing Slack section
    useEffect(() => {
        if (step === 'slack') {
            setSlackComplete(false);
            const timer = setTimeout(() => setSlackComplete(true), 1500);
            return () => clearTimeout(timer);
        }
    }, [step]);

    return (
        <div className="flex flex-col gap-y-4 w-full max-h-[65vh] sm:max-h-[90vh] overflow-y-auto px-1 sm:px-0">
            <div className="flex gap-x-2 font-bold items-center">
                <div className='bg-secondary rounded-full h-8 w-8 sm:h-12 sm:w-12 flex items-center justify-center border border-primary/20'>
                    <Bell className="text-primary h-4 w-4 sm:h-6 sm:w-6" />
                </div>
                <h1 className="text-sm sm:text-2xl">
                    Notifying Stakeholders
                </h1>
            </div>
            <p className="mb-2 mx-2 text-xs sm:text-base">
                The system is notifying stakeholders about the update.
            </p>

            {/* Email Section Accordion */}
            <div
                className={`transition-all duration-700 overflow-hidden ${collapse ? 'max-h-0 opacity-0' : 'max-h-[500px] opacity-100'
                    }`}
            >
                <div className="flex flex-col items-center justify-center p-2 sm:p-6">
                    <div className="rounded-lg p-2 sm:p-4 border border-white/10 w-full max-w-md mx-auto">
                        <div className="text-xs sm:text-sm mb-2 font-semibold text-center">Sending Emails:</div>
                        <ul className="space-y-1 flex flex-col items-center">
                            {emails.map((email, idx) => (
                                <li
                                    key={email}
                                    className={`flex items-center gap-x-2 text-xs sm:text-sm ${idx < currentIndex
                                        ? 'text-green-600'
                                        : idx === currentIndex
                                            ? 'font-bold text-blue-500'
                                            : 'text-gray-400'
                                        }`}
                                >
                                    {idx < currentIndex && <span>✅</span>}
                                    {idx === currentIndex && currentIndex < emails.length && <span>⏳</span>}
                                    {idx > currentIndex && <span>•</span>}
                                    <span>{email}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="text-xs italic pb-2 pt-2 text-center">
                        {currentIndex < emails.length
                            ? `Sending email to ${emails[currentIndex]}…`
                            : 'All stakeholders have been notified.'}
                    </div>
                </div>
            </div>

            {/* Slack Section */}
            {step === 'slack' && (
                <div className="flex flex-col items-center justify-center p-2 sm:p-6 animate-fade-in">
                    <div className="rounded-lg p-2 sm:p-4 border border-white/10 w-full max-w-md">
                        <div className="text-xs sm:text-sm mb-2 font-semibold text-center">Notifying Team Members on Slack:</div>
                        <div className="flex items-center gap-x-2 justify-center font-bold">
                            <img src="/icons/slack.svg" alt="Slack" className="h-8 w-8 sm:h-10 sm:w-10" />
                            <span className="text-xs sm:text-base">
                                {slackComplete ? "All Slack messages sent" : "Sending Slack notification…"}
                            </span>
                        </div>
                    </div>
                    <div className="text-xs italic pb-2 pt-2 text-center">
                        {slackComplete
                            ? "All team members have been notified in the #updates channel."
                            : "Team members will be notified in the #updates channel."}
                    </div>
                </div>
            )}
        </div>
    );
};

export default StakeholderNotificationCard;