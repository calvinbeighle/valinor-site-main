import React, { useEffect, useRef, useState } from "react";
import { TriangleAlert } from "lucide-react";

const WarningTrigger = ({
    message = "External system alert: Invoice overdue for Vendor X.",
    source = "SAP ERP",
    duration = 4000,
}: {
    message?: string;
    source?: string;
    duration?: number;
}) => {
    const [visible, setVisible] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        // Animate in
        const inTimeout = setTimeout(() => setVisible(true), 100);
        // Animate out
        const outTimeout = setTimeout(() => setVisible(false), duration + 100);
        return () => {
            clearTimeout(inTimeout);
            clearTimeout(outTimeout);
        };
    }, [duration]);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.7; // 0.7x speed (adjust as needed)
        }
    }, []);

    return (
        <div className="flex flex-col gap-y-4 sm:gap-y-6  max-h-[80vh] sm:max-h-none overflow-y-auto px-2 py-2">
            <div className="flex gap-x-2 font-bold items-center justify-start">
                <div className='bg-secondary rounded-full h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center border border-primary/20'>
                    <TriangleAlert className="text-primary h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <h1 className="text-base sm:text-lg">Warning from System</h1>
            </div>
            <p className="text-xs sm:text-base px-1 sm:px-2">
                This automation scans incoming emails for specific content and extracts relevant data.
            </p>
            <div className="flex flex-col justify-between items-center">
                <div className="w-full flex items-center justify-center">
                    <video
                        ref={videoRef}
                        src="/warning_animation.webm"
                        autoPlay
                        loop
                        muted
                        className="h-24 sm:h-36 rounded-lg"
                        style={{ pointerEvents: "none" }}
                    />
                </div>
                <div className="flex flex-col items-center justify-center gap-1 sm:gap-2 mt-2">
                    <h2 className="text-base sm:text-lg font-semibold text-warning-700 flex items-center gap-2">
                        <TriangleAlert className="inline h-4 w-4 sm:h-5 sm:w-5 text-warning-600 " />
                        Incoming Warning
                    </h2>
                    <p className="text-xs sm:text-base text-accent/90 italic text-center max-w-xs sm:max-w-md">
                        <span className="font-medium">{message}</span>
                        <br />
                        <span className="text-xs text-accent/60">Source: {source}</span>
                    </p>
                </div>
                <p className="text-xs sm:text-sm italic my-1 sm:my-2">
                    Collecting information from {source}...
                </p>
            </div>
        </div>
    );
};

export default WarningTrigger;