import React from 'react';
import Clock from '../Clock';
import ActionButton from '../ActionButton';

const pad = (num: number): string => num.toString().padStart(2, '0');

interface HomeProps {
    isClockedIn: boolean;
    isPaused: boolean;
    elapsedTime: number;
    lastAction: { type: string; time: Date; duration?: number } | null;
    onClockIn: () => void;
    onClockOut: () => void;
    onPause: () => void;
    onResume: () => void;
}

const Home: React.FC<HomeProps> = ({
    isClockedIn,
    isPaused,
    elapsedTime,
    lastAction,
    onClockIn,
    onClockOut,
    onPause,
    onResume
}) => {
    const formatDuration = (totalSeconds: number) => {
        if (totalSeconds < 0) totalSeconds = 0;
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        return `${pad(h)}h ${pad(m)}m ${pad(s)}s`;
    };

    return (
        <div className="flex flex-1 flex-col items-center justify-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex flex-col items-center gap-12">
                <Clock durationInSeconds={isClockedIn ? elapsedTime : (lastAction?.duration ?? 0)} />
                
                <div className="flex flex-col items-center gap-6 sm:flex-row">
                    {!isClockedIn ? (
                        <ActionButton
                            label="Clock In"
                            iconPath="M11 11.07V6a1 1 0 012 0v5.07l3.64 2.18a1 1 0 01-1 1.74l-4.14-2.48a1 1 0 01-.5-.87z M12 21a9 9 0 100-18 9 9 0 000 18z"
                            onClick={onClockIn}
                            isPrimary
                        />
                    ) : (
                        <>
                            {isPaused ? (
                                <ActionButton
                                    label="Resume"
                                    iconPath="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z M12 21a9 9 0 100-18 9 9 0 000 18z"
                                    onClick={onResume}
                                    isPrimary
                                />
                            ) : (
                                <ActionButton
                                    label="Pause"
                                    iconPath="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                    onClick={onPause}
                                    isPrimary
                                />
                            )}
                            <ActionButton
                                label="Clock Out"
                                iconPath="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                onClick={onClockOut}
                            />
                        </>
                    )}
                </div>

                {lastAction && (
                    <div 
                        key={lastAction.time.toISOString()}
                        className="mt-6 w-full max-w-sm rounded-2xl border border-white/10 bg-black/20 p-4 text-center shadow-lg backdrop-blur-lg animate-fade-in-up">
                        <p className="text-lg text-white/80">
                            Last Action: <span className="font-semibold text-white">{lastAction.type}</span>
                        </p>
                        <p className="text-sm text-white/60">
                            At: {lastAction.time.toLocaleTimeString()}
                        </p>
                        {lastAction.type === 'Clocked Out' && typeof lastAction.duration === 'number' && (
                             <p className="mt-1 text-sm text-white/60">
                                Duration: <span className="font-semibold text-white">{formatDuration(lastAction.duration)}</span>
                            </p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;