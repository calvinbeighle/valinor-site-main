import React from "react";
import { ArrowUp } from "lucide-react";

const stats = [
    { value: "90%", label: "time savings" },
    { value: "10h", label: "per week/employee saved" },
    { value: "100%", label: "audit trail" },
    { value: "5x", label: "less errors occurred" },
];

const BigStatistics = () => (
    <div className="flex justify-center items-center w-full min-h-[25vh] px-4 sm:px-0">
        <div className="w-full max-w-[80rem]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 my-8">
                {stats.map((stat, i) => {
                    // The further left the card, the greater the offset
                    const total = stats.length - 1;
                    const maxOffset = 96; // px, adjust as needed
                    const initialX = maxOffset * (total - i);

                    return (
                        <div
                            key={i}
                            className={`
        metric-card metallic-hover select-none cursor-default flex flex-col items-start justify-center min-h-[120px]
        bg-white/80 dark:bg-black/40 shadow-lg rounded-xl duration-500 hover:shadow-2xl group relative px-6 overflow-hidden
        opacity-0 animate-fade-in-right-to-left
      `}
                            style={{
                                transform: `translateX(${initialX}px)`,
                                animationDelay: '2.4s', // <-- 2 second delay before animation starts
                                animationFillMode: 'forwards',
                                animationDuration: '1.7s',
                            }}
                        >
                            {/* Metallic shine overlay */}
                            <span className="pointer-events-none absolute inset-0 metallic-shine" />
                            <div className="relative flex items-center w-full">
                                <span className="mb-2 text-5xl sm:text-6xl lg:text-7xl font-normal duration-300 group-hover:scale-110 flex items-center">
                                    {stat.value}
                                    {/* Green circle with up arrow, aligned to top of value */}
                                    <span className="inline-flex ml-1 self-start relative -top-1">
                                        <span className="bg-green-500 text-white rounded-full w-4 h-4 flex items-center justify-center shadow-lg">
                                            <ArrowUp className="h-2.5 w-2.5" />
                                        </span>
                                    </span>
                                </span>
                            </div>
                            <span className="text-readable text-lg font-extralight opacity-80 group-hover:opacity-100 transition-opacity duration-300 text-left">
                                {stat.label}
                            </span>
                            <span
                                className="block h-0.5 w-12 bg-white mt-2 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                            ></span>
                        </div>
                    );
                })}
            </div>
        </div>
    </div>
);

export default BigStatistics;