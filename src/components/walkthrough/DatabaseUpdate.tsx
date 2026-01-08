import { Database, Loader, Check } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface DatabaseUpdateCardProps {
    description?: string;
    recordType: string;
    updatedFields: string[];
    user: string;
    isPaused: boolean;
}

const DatabaseUpdateCard: React.FC<DatabaseUpdateCardProps> = ({
    recordType,
    updatedFields,
    user,
    description,
    isPaused
}) => {
    const [completed, setCompleted] = useState<boolean[]>(Array(updatedFields.length).fill(false));
    const [loggedIn, setLoggedIn] = useState(false);
    const [showUpdatingFields, setShowUpdatingFields] = useState(false);
    const [showFieldList, setShowFieldList] = useState(false); // NEW STATE
    const [showSuccess, setShowSuccess] = useState(false); // NEW STATE
    const currentRef = useRef(0);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const loginTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const updateFieldsTimeoutRef = useRef<NodeJS.Timeout | null>(null); // NEW REF
    const terminalRef = useRef<HTMLDivElement>(null);
    const lastLineRef = useRef<HTMLDivElement>(null);

    // Only reset state when updatedFields.length or user changes (NOT isPaused)
    useEffect(() => {
        setCompleted(Array(updatedFields.length).fill(false));
        setLoggedIn(false);
        setShowUpdatingFields(false);
        setShowFieldList(false); // RESET
        setShowSuccess(false); // RESET
        currentRef.current = 0;

        if (loginTimeoutRef.current) clearTimeout(loginTimeoutRef.current);
        if (updateFieldsTimeoutRef.current) clearTimeout(updateFieldsTimeoutRef.current);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        // Only start login if not paused
        if (!isPaused) {
            loginTimeoutRef.current = setTimeout(() => setLoggedIn(true), 700);
        }

        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            if (loginTimeoutRef.current) clearTimeout(loginTimeoutRef.current);
            if (updateFieldsTimeoutRef.current) clearTimeout(updateFieldsTimeoutRef.current);
        };
    }, [updatedFields.length, user]); // <-- REMOVE isPaused

    // Show updating fields after a pause when loggedIn becomes true
    useEffect(() => {
        if (isPaused) {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            if (updateFieldsTimeoutRef.current) clearTimeout(updateFieldsTimeoutRef.current);
            return;
        }

        if (loggedIn) {
            updateFieldsTimeoutRef.current = setTimeout(() => {
                setShowUpdatingFields(true);
                setShowFieldList(false); // Reset before showing

                timeoutRef.current = setTimeout(() => {
                    setShowFieldList(true);
                    // DO NOT start ticking here!
                }, 400);
            }, 500);
        } else {
            setShowUpdatingFields(false);
            setShowFieldList(false);
        }
        return () => {
            if (updateFieldsTimeoutRef.current) clearTimeout(updateFieldsTimeoutRef.current);
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, [loggedIn, updatedFields.length, isPaused]);

    // Ticking effect: only here!
    useEffect(() => {
        // Sync currentRef to completed fields count on resume
        if (showFieldList && !isPaused) {
            const completedCount = completed.filter(Boolean).length;
            if (currentRef.current !== completedCount) {
                currentRef.current = completedCount;
            }
        }

        if (
            showFieldList &&
            !isPaused &&
            currentRef.current < updatedFields.length
        ) {
            function tick() {
                if (isPaused) return;
                const idx = currentRef.current;
                setCompleted(prev => {
                    // Only update if not already completed
                    if (prev[idx]) return prev;
                    const next = [...prev];
                    if (idx < updatedFields.length) {
                        next[idx] = true;
                    }
                    return next;
                });
                currentRef.current += 1;
                if (currentRef.current < updatedFields.length && !isPaused) {
                    timeoutRef.current = setTimeout(tick, 300);
                }
            }
            timeoutRef.current = setTimeout(tick, 300);
            return () => {
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
            };
        } else {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        }
    }, [showFieldList, isPaused, updatedFields.length]);

    useEffect(() => {
        // When all fields are completed, show the success message after a short pause
        if (
            showFieldList &&
            completed.length > 0 &&
            completed.every(Boolean)
        ) {
            const successTimeout = setTimeout(() => setShowSuccess(true), 500); // 500ms pause
            return () => clearTimeout(successTimeout);
        } else {
            setShowSuccess(false);
        }
    }, [completed, showFieldList]);

    useEffect(() => {
        if (lastLineRef.current && terminalRef.current) {
            lastLineRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    }, [completed, showSuccess]);

    return (
        <div>
            <div className="space-y-4">
                <div className="flex gap-x-2 font-bold items-center justify-start">
                    <div className='bg-secondary rounded-full h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center border border-primary/20'>
                        <Database className="text-primary h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <h1 className="text-base sm:text-lg">Updating Backend Systems</h1>
                </div>
                {/* Description: only show on sm and up */}
                <p className="hidden sm:block text-base">
                    {description || "The system is updating records in the database."}
                </p>
                <div className="text-xs sm:text-sm mb-2 font-semibold text-neutral-500">Update Details</div>
                <div className="rounded-lg p-0 bg-[#23272e] border border-black/30 shadow-lg font-mono h-[80vw] max-h-[70vh] sm:h-[20rem] sm:max-h-[20rem]">
                    {/* Mac traffic lights */}
                    <div className="flex items-center px-3 py-2 sm:px-4 rounded-t-lg bg-[#1a1d23] border-b border-black/40">
                        <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-red-500 mr-2 border border-black/20"></span>
                        <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-yellow-400 mr-2 border border-black/20"></span>
                        <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-green-500 border border-black/20"></span>
                    </div>
                    <div
                        ref={terminalRef}
                        className="p-2 sm:p-4 text-white overflow-y-auto h-[calc(80vw-2.5rem)] max-h-[60vh] sm:h-auto scrollbar-hide"
                    >
                        <div className="space-y-2">
                            <div className="flex gap-x-2 text-xs sm:text-sm">
                                <span className="font-semibold">$: Logging in to backend system...</span>
                            </div>
                            {loggedIn && (
                                <>
                                    <div className="flex flex-col sm:flex-row gap-x-2 text-xs sm:text-sm">
                                        <span className="font-semibold">$: Logged into backend system as:</span>
                                        <span className="break-all">{user}</span>
                                    </div>
                                    {showUpdatingFields && (
                                        <div className="text-xs sm:text-sm">
                                            <span className="font-semibold">$: Updating Fields:</span>
                                            {showFieldList && (
                                                <div className='pl-8 sm:pl-16'>
                                                    {updatedFields.map((field, index) => {
                                                        const isLast = index === completed.findLastIndex(Boolean) + 1 || (showSuccess && index === updatedFields.length - 1);
                                                        return (
                                                            <div
                                                                key={index}
                                                                className="flex gap-x-2 items-center"
                                                                ref={isLast && !showSuccess ? lastLineRef : undefined}
                                                            >
                                                                {completed[index] ? (
                                                                    <Check className="text-green-500 h-4 w-4" />
                                                                ) : (
                                                                    <Loader className="text-neutral-500 h-4 w-4 animate-spin" />
                                                                )}
                                                                <p>{field}</p>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                    {showSuccess && (
                                        <div
                                            className="flex gap-x-2 text-xs sm:text-sm items-center"
                                            ref={lastLineRef}
                                        >
                                            <span className="font-semibold ">$: ✅ <span className='text-green-400'>Backend updated successfully</span></span>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                </div>
                <div className="text-xs italic pb-4 hidden md:block">
                    Applying changes to the database…
                </div>
            </div>
        </div>
    );
};

export default DatabaseUpdateCard;