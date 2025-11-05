import React from 'react';

interface TimerDisplayProps {
    totalSeconds: number;
    remainingSeconds: number;
    onPause: () => void;
    onResume: () => void;
    onCancel: () => void;
    isPaused: boolean;
}

const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    
    let timeString = '';
    if (h > 0) {
      timeString += `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    } else {
      timeString += `${m.toString()}:${s.toString().padStart(2, '0')}`;
    }
    return timeString;
};

const TimerDisplay: React.FC<TimerDisplayProps> = ({ 
    totalSeconds, 
    remainingSeconds,
    onPause,
    onResume,
    onCancel,
    isPaused
}) => {
    const radius = 120;
    const circumference = 2 * Math.PI * radius;
    const progress = totalSeconds > 0 ? (totalSeconds - remainingSeconds) / totalSeconds : 0;
    const strokeDashoffset = circumference * (1 - progress);

    return (
        <div className="flex w-full flex-col items-center justify-center space-y-12">
            <div className="relative flex h-72 w-72 items-center justify-center">
                <svg className="absolute h-full w-full -rotate-90 transform" viewBox="0 0 250 250">
                    <circle 
                        cx="125" 
                        cy="125" 
                        r={radius} 
                        stroke="#333333" 
                        strokeWidth="10" 
                        fill="transparent" 
                    />
                    <circle 
                        cx="125" 
                        cy="125" 
                        r={radius} 
                        stroke="#FF9500" // iOS orange
                        strokeWidth="10" 
                        fill="transparent" 
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        style={{ transition: 'stroke-dashoffset 1s linear' }}
                    />
                </svg>
                <div className="text-6xl font-thin tracking-wider">
                    {formatTime(remainingSeconds)}
                </div>
            </div>

            <div className="mt-8 flex w-full justify-around px-8">
                <button 
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-[#333333] text-lg text-white"
                    onClick={onCancel}
                    aria-label="Cancel timer"
                >
                    Cancel
                </button>
                {isPaused ? (
                    <button
                        className="flex h-20 w-20 items-center justify-center rounded-full bg-green-800 text-lg text-green-200"
                        onClick={onResume}
                        aria-label="Resume timer"
                    >
                        Resume
                    </button>
                ) : (
                    <button
                        className="flex h-20 w-20 items-center justify-center rounded-full bg-[#562d00] text-orange-300"
                        onClick={onPause}
                        aria-label="Pause timer"
                    >
                        Pause
                    </button>
                )}
            </div>
        </div>
    );
};

export default TimerDisplay;
