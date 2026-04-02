import { useState, useEffect } from 'react';
import LogoIcon from './LogoIcon';

export default function Preloader() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1500); // 1.5 segundos
        return () => clearTimeout(timer);
    }, []);

    return (
        <div
            className={`fixed inset-0 z-[9999] bg-navy flex items-center justify-center transition-all duration-700 pointer-events-none ${loading ? 'opacity-100' : 'opacity-0'}`}
        >
            <div className="flex flex-col items-center gap-4">
                <div className="animate-pulse">
                    <LogoIcon size={80} />
                </div>
                <div className="overflow-hidden">
                </div>
                <div className="w-16 h-[2px] bg-cyan/20 rounded-full overflow-hidden mt-1">
                    <div className="h-full bg-cyan animate-[progress_1s_ease-in-out_infinite]" />
                </div>
            </div>

            <style>{`
                @keyframes progress {
                    0% { width: 0%; transform: translateX(-100%); }
                    100% { width: 100%; transform: translateX(100%); }
                }
            `}</style>
        </div>
    );
}
