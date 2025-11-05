import React from 'react';
import { useCurrentTime } from '../hooks/useCurrentTime';

const pad = (num: number): string => num.toString().padStart(2, '0');

const AnimatedDigit: React.FC<{ digit: string }> = React.memo(({ digit }) => {
    return (
        <span className="relative inline-block h-[1em] w-[0.6em] align-bottom overflow-hidden">
            <span
                key={digit}
                className="absolute inset-0 flex items-center justify-center animate-digit"
            >
                {digit}
            </span>
        </span>
    );
});

interface ClockProps {
    durationInSeconds?: number;
}

const Clock: React.FC<ClockProps> = ({ durationInSeconds }) => {
    const time = useCurrentTime();

    // If durationInSeconds is provided (including 0), display as a timer.
    if (typeof durationInSeconds === 'number') {
        const h = Math.floor(durationInSeconds / 3600);
        const m = Math.floor((durationInSeconds % 3600) / 60);
        const s = durationInSeconds % 60;

        const hours = pad(h);
        const minutes = pad(m);
        const seconds = pad(s);

        return (
            <div className="flex flex-col items-center justify-center text-center text-white">
                <div 
                    className="font-sans text-6xl font-bold tracking-tight sm:text-8xl md:text-9xl"
                >
                    <span>
                        {hours.split('').map((d, i) => <AnimatedDigit key={`h-${i}`} digit={d} />)}
                    </span>
                    <span className="mx-1 opacity-50 sm:mx-2">:</span>
                    <span>
                        {minutes.split('').map((d, i) => <AnimatedDigit key={`m-${i}`} digit={d} />)}
                    </span>
                    <span className="mx-1 opacity-50 sm:mx-2">:</span>
                    <span className="text-pink-400">
                        {seconds.split('').map((d, i) => <AnimatedDigit key={`s-${i}`} digit={d} />)}
                    </span>
                </div>
                <p className="mt-4 text-lg text-white/70 md:text-2xl">Session Duration</p>
            </div>
        );
    }
    
    // Default behavior: show current time and date
    const hours = pad(time.getHours());
    const minutes = pad(time.getMinutes());
    const seconds = pad(time.getSeconds());

    const dateString = time.toLocaleDateString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <div className="flex flex-col items-center justify-center text-center text-white">
            <div 
                className="font-sans text-6xl font-bold tracking-tight sm:text-8xl md:text-9xl"
            >
                <span>
                    {hours.split('').map((d, i) => <AnimatedDigit key={`h-${i}`} digit={d} />)}
                </span>
                <span className="mx-1 opacity-50 sm:mx-2">:</span>
                <span>
                    {minutes.split('').map((d, i) => <AnimatedDigit key={`m-${i}`} digit={d} />)}
                </span>
                <span className="mx-1 opacity-50 sm:mx-2">:</span>
                <span className="text-pink-400">
                    {seconds.split('').map((d, i) => <AnimatedDigit key={`s-${i}`} digit={d} />)}
                </span>
            </div>
            <p className="mt-4 text-lg text-white/70 md:text-2xl">{dateString}</p>
        </div>
    );
};

export default Clock;