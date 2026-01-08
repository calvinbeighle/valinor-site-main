import { Upload } from "lucide-react";
import { useEffect, useState, useRef } from "react";

// Typewriter hook with pause support
const useTypewriter = (text: string, delay: number = 18, isPaused: boolean = false) => {
    const [displayed, setDisplayed] = useState("");
    const [index, setIndex] = useState(0);

    useEffect(() => {
        setDisplayed("");
        setIndex(0);
    }, [text]);

    useEffect(() => {
        if (!text || isPaused || index >= text.length) return;
        const interval = setInterval(() => {
            setDisplayed((prev) => prev + text[index]);
            setIndex((prev) => prev + 1);
        }, delay);
        return () => clearInterval(interval);
    }, [text, delay, isPaused, index]);

    return displayed;
};

interface NotificationCardProps {
    title: string;
    sender: string; 
    content: string;
    description: string;
    isPaused?: boolean;
}

const stripHtml = (html: string) => {
    if (!html) return "";
    const div = document.createElement("div");
    div.innerHTML = html;
    return div.textContent || div.innerText || "";
};


const NewNotificationCard: React.FC<NotificationCardProps> = ({ title, sender, content, description, isPaused = false }) => {
    // Animation state
    const [showHeader, setShowHeader] = useState(false);
    const [showContent, setShowContent] = useState(false);
    const [animationDone, setAnimationDone] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // 1. Only reset state when notification changes
    useEffect(() => {
        setShowHeader(false);
        setShowContent(false);
        setAnimationDone(false);
    }, [title, sender, content, description]);

    // 2. Control header/content reveal with timers, but don't reset on pause/resume
    useEffect(() => {
        let t1: NodeJS.Timeout, t2: NodeJS.Timeout;
        if (!isPaused) {
            if (!showHeader) {
                t1 = setTimeout(() => setShowHeader(true), 500);
            }
            if (!showContent) {
                t2 = setTimeout(() => setShowContent(true), 1300);
            }
        }
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, [isPaused, showHeader, showContent]);

    // Use plain text for animation
    const plainText = stripHtml(content || "This is a sample notification content. The automation will process this notification.");
    const typewriterContent = useTypewriter(showContent ? plainText : "", 18, isPaused);

    // When typewriter finishes, show HTML
    useEffect(() => {
        if (showContent && typewriterContent.length === plainText.length && plainText.length > 0) {
            const t = setTimeout(() => setAnimationDone(true), 400);
            return () => clearTimeout(t);
        }
    }, [typewriterContent, showContent, plainText]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [typewriterContent, showContent, animationDone]);

    return (
        <div>
            <div className="flex flex-col gap-y-4">
                <div className="flex gap-x-2 font-bold items-center justify-start">
                    <div className='bg-secondary rounded-full h-12 w-12 flex items-center justify-center'>
                        <Upload className="text-primary h-6 w-6" />
                    </div>
                    <h1>Software Notification Received</h1>
                </div>
                <p className="px-2">
                    {description || "This automation processes notifications from your connected software systems."}
                </p>
                <div
                    ref={scrollRef}
                    className="
                        rounded-lg p-4 border border-white/10
                        w-full
                        max-w-full
                        min-h-[220px]
                        max-h-[220px]
                        sm:min-h-[260px]
                        sm:max-h-[260px]
                        md:min-h-[320px]
                        md:max-h-[320px]
                        lg:min-h-[380px]
                        lg:max-h-[380px]
                        overflow-auto
                        bg-secondary
                        scrollbar-hide
                    "
                >
                    <div className="text-sm mb-2 font-semibold text-neutral-500">Notification Preview</div>
                    <div className="space-y-2">
                        <div className="flex flex-col bg-secondary rounded-xl p-4">
                            {/* Header */}
                            <div
                                className={`transition-all duration-500 ease-out ${
                                    showHeader ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
                                }`}
                            >
                                <div className="flex items-center gap-x-3">
                                    <div className="h-8 w-8 items-center justify-center bg-blue-500 rounded-full hidden md:flex">
                                        <Upload className="text-white h-5 w-5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <p className="font-semibold">{sender}</p>
                                        <div className=" text-sm font-semibold ">
                                            Notification: <span className="font-normal">{title}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Content */}
                            <div
                                className={`mt-3 md:p-4 md:px-6 transition-all duration-500 ease-out ${
                                    showContent ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
                                }`}
                            >
                                <div className="text-sm md:px-5 font-mono text-accent/60 whitespace-pre-line">
                                    {
                                        
                                               <>
                                            {typewriterContent.split('\n').map((line, idx, arr) => (
                                                <span key={idx}>
                                                    {line}
                                                    {idx < arr.length - 1 && <br />}
                                                </span>
                                            ))}
                                            <span className="animate-pulse text-primary">█</span>
                                        </>
                                        
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="text-xs italic px-2 pb-4 ">
                    Processing notification from external system…
                </div>
            </div>
        </div>
    );
};

export default NewNotificationCard;