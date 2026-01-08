import { Check, Loader } from 'lucide-react';
import { useEffect, useRef, useState, useLayoutEffect } from 'react';


interface ComplianceValidationProps {
    documentName: string;
    validator: string;
    extractedData: string[];
    complianceRules: string[];
    isPaused: boolean;
}

const ComplianceValidation: React.FC<ComplianceValidationProps> = ({
    documentName,
    validator,
    extractedData,
    complianceRules,
    isPaused
}) => {
    const [visibleDataLines, setVisibleDataLines] = useState(0);
    const [showExtractionComplete, setShowExtractionComplete] = useState(false);
    const [rulesBoxActive, setRulesBoxActive] = useState(false);
    const [ruleStatuses, setRuleStatuses] = useState<string[]>([]);
    const [typedLines, setTypedLines] = useState<string[]>([]);
    const [typingIndex, setTypingIndex] = useState(0);
    const [typingCharIndex, setTypingCharIndex] = useState(0);
    const [start, setStart] = useState(false);
    const dataBoxRef = useRef<HTMLDivElement>(null);
    const rulesBoxRef = useRef<HTMLDivElement>(null);
    const typingIndexRef = useRef(0);
    const typingCharIndexRef = useRef(0);

    // Track current line and char for resume
    const typingLineRef = useRef(0);
    const typingCharRef = useRef(0);

    useEffect(() => {
        // Add a small delay before starting the animation
        const delayTimer = setTimeout(() => setStart(true), 600); // 600ms delay, adjust as needed
        return () => clearTimeout(delayTimer);
    }, []);

    useEffect(() => {
        typingIndexRef.current = typingIndex;
    }, [typingIndex]);
    useEffect(() => {
        typingCharIndexRef.current = typingCharIndex;
    }, [typingCharIndex]);

    useEffect(() => {
        // Only reset everything when starting fresh (not on pause/resume)
        if (!start || !extractedData.length) return;
        setTypedLines([]);
        setShowExtractionComplete(false);
        setRulesBoxActive(false);
        setRuleStatuses(Array(complianceRules.length).fill('idle'));
        typingLineRef.current = 0;
        typingCharRef.current = 0;
    }, [start, extractedData, complianceRules.length]);

    useEffect(() => {
        if (!start || !extractedData.length || isPaused) return;

        let cancelled = false;

        function typeChar() {
            if (cancelled || isPaused) return;
            const lineIdx = typingLineRef.current;
            const charIdx = typingCharRef.current;
            if (lineIdx >= extractedData.length) {
                setTimeout(() => setShowExtractionComplete(true), 400);
                setTimeout(() => setRulesBoxActive(true), 800);
                return;
            }
            setTypedLines(prev => {
                const newLines = [...prev];
                if (!newLines[lineIdx]) newLines[lineIdx] = "";
                newLines[lineIdx] = extractedData[lineIdx].slice(0, charIdx + 1);
                return newLines;
            });
            if (charIdx < extractedData[lineIdx].length - 1) {
                typingCharRef.current++;
                setTimeout(typeChar, 8 + Math.random() * 14);
            } else {
                typingLineRef.current++;
                typingCharRef.current = 0;
                setTimeout(typeChar, 120);
            }
        }

        typeChar();

        return () => {
            cancelled = true;
        };
    }, [isPaused, start, extractedData]);

    // Animate compliance rules when box becomes active
    useEffect(() => {
        if (!rulesBoxActive || isPaused) return;
        setRuleStatuses(Array(complianceRules.length).fill('idle'));
        const timers: NodeJS.Timeout[] = [];
        complianceRules.forEach((_, i) => {
            timers.push(
                setTimeout(() => {
                    setRuleStatuses(statuses => {
                        const next = [...statuses];
                        next[i] = 'loading';
                        return next;
                    });
                }, i * 500)
            );
            timers.push(
                setTimeout(() => {
                    setRuleStatuses(statuses => {
                        const next = [...statuses];
                        next[i] = 'done';
                        return next;
                    });
                }, i * 500 + 700)
            );
        });
        return () => timers.forEach(clearTimeout);
    }, [rulesBoxActive, complianceRules.length, isPaused]);

    // Scroll extracted data box when visibleDataLines changes
    useEffect(() => {
        if (dataBoxRef.current) {
            const children = dataBoxRef.current.querySelectorAll('.extracted-data-line');
            if (children.length > 0) {
                const lastVisible = children[visibleDataLines - 1];
                if (lastVisible) {
                    (lastVisible as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'end' });
                }
            }
        }
    }, [visibleDataLines, showExtractionComplete]);

    // Scroll compliance rules box when ruleStatuses changes
    useEffect(() => {
        if (rulesBoxRef.current) {
            const children = rulesBoxRef.current.querySelectorAll('.compliance-rule-line');
            const lastVisibleIdx = ruleStatuses.findIndex(s => s !== 'idle') - 1;
            const lastVisible = children[lastVisibleIdx >= 0 ? lastVisibleIdx : 0];
            if (lastVisible) {
                (lastVisible as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'end' });
            }
        }
    }, [ruleStatuses]);

    // Add this derived variable:
    const allComplianceChecksComplete = ruleStatuses.every(status => status === 'done') && complianceRules.length > 0;

    // Always scroll data box to bottom when typedLines changes and extracting data box is visible
    useLayoutEffect(() => {
        const isDesktop = window.innerWidth >= 640;
        const extractingBoxVisible = isDesktop || !showExtractionComplete;
        if (dataBoxRef.current && extractingBoxVisible) {
            if (!isDesktop) {
                setTimeout(() => {
                    if (dataBoxRef.current) {
                        dataBoxRef.current.scrollTop = dataBoxRef.current.scrollHeight;
                    }
                }, 0);
            } else {
                dataBoxRef.current.scrollTop = dataBoxRef.current.scrollHeight;
            }
        }
    }, [typedLines, showExtractionComplete]);

    // When either complete message appears, scroll both boxes to bottom
    useEffect(() => {
        // When either complete message appears, scroll both boxes to bottom
        if (showExtractionComplete || allComplianceChecksComplete) {
            if (dataBoxRef.current) {
                dataBoxRef.current.scrollTop = dataBoxRef.current.scrollHeight;
            }
            if (rulesBoxRef.current) {
                rulesBoxRef.current.scrollTop = rulesBoxRef.current.scrollHeight;
            }
        }
    }, [showExtractionComplete, allComplianceChecksComplete]);

    return (
        <div className="w-full max-h-[65rem] overflow-auto">
            <div className="flex flex-col gap-y-4">
                <div className="flex gap-x-2 font-bold items-center">
                    <div className='bg-secondary rounded-full h-12 w-12 flex items-center justify-center border border-primary/20'>
                        <Check className="text-primary h-6 w-6" />
                    </div>
                    <h1 className="text-lg sm:text-xl">Validating Extracted Data for Compliance</h1>
                </div>
                {/* Description: only show on sm and up */}
                <p className='hidden sm:block px-2 text-sm sm:text-base'>
                    The extracted data from <span className="font-medium">{documentName}</span> is being validated against compliance rules.
                </p>
                <div className="rounded-lg p-2 sm:p-4 border border-white/10">
                    <div className="text-sm mb-2 font-semibold text-neutral-500">Validation Details</div>
                    {/* Mobile: Show one box at a time, fit in max-h-[30rem] */}
                    <div className="flex flex-col gap-4 sm:hidden max-h-[34rem]">
                        {!showExtractionComplete ? (
                            <div
                                ref={dataBoxRef}
                                className="bg-secondary rounded-lg p-2 h-[18rem] sm:h-80 max-h-[22rem] overflow-auto scrollbar-hide"
                            >
                                <div className="text-sm font-semibold mb-2">Extracting Data:</div>
                                {typedLines.map((data, index) => (
                                    <div
                                        key={index}
                                        className={`extracted-data-line ml-2 font-mono transition-all duration-500 ease-out
                                            opacity-100 translate-y-0
                                        `}
                                    >
                                        {data}
                                        {index === typedLines.length - 1 && data.length < extractedData[index]?.length ? (
                                            <span
                                                className="animate-pulse"
                                                style={{
                                                    display: 'inline-block',
                                                    width: '0.7ch',
                                                    height: '1.1em',
                                                    background: 'currentColor',
                                                    verticalAlign: 'middle',
                                                    borderRadius: '2px',
                                                    marginLeft: '1px'
                                                }}
                                            ></span>
                                        ) : null}
                                    </div>
                                ))}
                                <div style={{ minHeight: 24 }} /> {/* Spacer for alignment */}
                                <div
                                    className={`ml-2 mt-4 text-black font-semibold flex items-center transition-all duration-500
                                        ${showExtractionComplete ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}
                                    `}
                                >
                                    <span className="mr-2">✅</span> Data extraction complete
                                </div>
                            </div>
                        ) : (
                            <div
                                ref={rulesBoxRef}
                                className={`bg-secondary rounded-lg p-2 h-[18rem] sm:h-80 max-h-[22rem] overflow-auto scrollbar-hide transition-all duration-300
                                    ${!rulesBoxActive ? "opacity-50 pointer-events-none grayscale" : ""}
                                `}
                            >
                                <div className="text-sm font-semibold mb-2">Compliance Rules:</div>
                                {complianceRules.map((rule, index) => (
                                    <div
                                        key={index}
                                        className={`compliance-rule-line ml-2 font-mono flex items-center gap-2`}
                                    >
                                        {ruleStatuses[index] === 'done' ? (
                                            <Check className="text-green-500 h-4 w-4" />
                                        ) : ruleStatuses[index] === 'loading' ? (
                                            <Loader className="text-neutral-500 h-4 w-4 animate-spin" />
                                        ) : (
                                            <span>-</span>
                                        )}
                                        {rule}
                                    </div>
                                ))}
                                <div style={{ minHeight: 24 }} /> {/* Spacer for alignment */}
                                {rulesBoxActive && allComplianceChecksComplete && (
                                    <div className="ml-2 mt-4 font-semibold flex items-center transition-all duration-500">
                                        <span className="mr-2">✅</span> Compliance checks complete
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                    {/* Desktop: Show both boxes side by side */}
                    <div className="hidden sm:flex flex-row gap-4">
                        <div
                            ref={dataBoxRef}
                            className="bg-secondary rounded-lg p-4 flex-1 h-80 overflow-auto scrollbar-hide"
                        >
                            <div className="text-sm font-semibold mb-2">Extracting Data:</div>
                            {typedLines.map((data, index) => (
                                <div
                                    key={index}
                                    className={`extracted-data-line ml-4 font-mono transition-all duration-500 ease-out
                                        opacity-100 translate-y-0
                                    `}
                                >
                                    {data}
                                    {index === typedLines.length - 1 && data.length < extractedData[index]?.length ? (
                                        <span
                                            className="animate-pulse"
                                            style={{
                                                display: 'inline-block',
                                                width: '0.7ch',
                                                height: '1.1em',
                                                background: 'currentColor',
                                                verticalAlign: 'middle',
                                                borderRadius: '2px',
                                                marginLeft: '1px'
                                            }}
                                        ></span>
                                    ) : null}
                                </div>
                            ))}
                            <div
                                className={`ml-4 mt-4 font-semibold flex items-center transition-all duration-500
                                    ${showExtractionComplete ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}
                                `}
                            >
                                <span className="mr-2">✅</span> Data extraction complete
                            </div>
                        </div>
                        <div
                            ref={rulesBoxRef}
                            className={`bg-secondary rounded-lg p-4 flex-1 h-80 overflow-auto scrollbar-hide transition-all duration-300
                                ${!rulesBoxActive ? "opacity-50 pointer-events-none grayscale" : ""}
                            `}
                        >
                            <div className="text-sm font-semibold mb-2">Compliance Rules:</div>
                            {complianceRules.map((rule, index) => (
                                <div
                                    key={index}
                                    className={`compliance-rule-line ml-4 font-mono flex items-center gap-2`}
                                >
                                    {ruleStatuses[index] === 'done' ? (
                                        <Check className="text-green-500 h-4 w-4" />
                                    ) : ruleStatuses[index] === 'loading' ? (
                                        <Loader className="text-neutral-500 h-4 w-4 animate-spin" />
                                    ) : (
                                        <span>-</span>
                                    )}
                                    {rule}
                                </div>
                            ))}
                            {rulesBoxActive && allComplianceChecksComplete && (
                                <div className="ml-2 mt-4 font-semibold flex items-center transition-all duration-500">
                                    <span className="mr-2">✅</span> Compliance checks complete
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="text-xs italic pb-4 hidden md:block">
                    Validating data for regulatory and internal compliance…
                </div>
            </div>
        </div>
    );
};

export default ComplianceValidation;