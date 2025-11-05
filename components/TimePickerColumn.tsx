import React, { useRef, useEffect } from 'react';

interface TimePickerColumnProps {
    unit: string;
    value: number;
    setValue: (value: number) => void;
    max: number;
}

const TimePickerColumn: React.FC<TimePickerColumnProps> = ({ unit, value, setValue, max }) => {
    const numbers = Array.from({ length: max + 1 }, (_, i) => i);
    const scrollRef = useRef<HTMLDivElement>(null);
    const itemHeight = 56; // h-14 in tailwind
    const isScrolling = useRef<number | null>(null);

    // Sync scroll position with state value when it changes from outside
    useEffect(() => {
        if (scrollRef.current && !isScrolling.current) {
            scrollRef.current.scrollTop = value * itemHeight;
        }
    }, [value]);

    const handleScroll = () => {
        if (scrollRef.current) {
            if (isScrolling.current) {
                clearTimeout(isScrolling.current);
            }
            isScrolling.current = window.setTimeout(() => {
                const scrollTop = scrollRef.current!.scrollTop;
                const selectedIndex = Math.round(scrollTop / itemHeight);
                
                if (selectedIndex !== value) {
                    setValue(selectedIndex);
                }
                
                // Snap to final position after state update
                scrollRef.current!.scrollTo({ top: selectedIndex * itemHeight, behavior: 'smooth' });

                isScrolling.current = null;
            }, 150);
        }
    };
    
    return (
        <div className="flex items-center space-x-2">
            <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="hide-scrollbar h-56 w-16 snap-y snap-mandatory overflow-y-scroll [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]"
            >
                <div className="h-[84px]"></div> {/* Top padding */}
                {numbers.map(num => (
                    <div
                        key={num}
                        className="flex h-14 items-center justify-center snap-center text-3xl"
                    >
                        {num}
                    </div>
                ))}
                <div className="h-[84px]"></div> {/* Bottom padding */}
            </div>
            <span className="text-xl font-medium">{unit}</span>
        </div>
    );
};

export default TimePickerColumn;
