import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import MyAttendance from './components/pages/MyAttendance';
import Home from './components/pages/Home';
import Team from './components/pages/Team';
import Reports from './components/pages/Reports';
import Settings from './components/pages/Settings';

export interface UserProfile {
    name: string;
    designation: string;
    image: string;
}

const App: React.FC = () => {
    const [activeView, setActiveView] = useState('My Attendance');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [userProfile, setUserProfile] = useState<UserProfile>(() => {
        try {
            const savedProfile = localStorage.getItem('userProfile');
            if (savedProfile) {
                return JSON.parse(savedProfile);
            }
        } catch (error) {
            console.error('Failed to parse user profile from localStorage', error);
        }
        return {
            name: 'Alex Johnson',
            designation: 'Senior Developer',
            image: 'https://picsum.photos/100',
        };
    });

    // Clock state lifted from Home.tsx
    const [isClockedIn, setIsClockedIn] = useState(false);
    const [isPaused, setIsPaused] = useState(false);
    const [clockInTime, setClockInTime] = useState<Date | null>(null);
    const [pauseTime, setPauseTime] = useState<Date | null>(null);
    const [totalPausedDuration, setTotalPausedDuration] = useState(0); // in milliseconds
    const [elapsedTime, setElapsedTime] = useState(0); // in seconds
    const [lastAction, setLastAction] = useState<{ type: string; time: Date; duration?: number } | null>(null);

    useEffect(() => {
        try {
            localStorage.setItem('userProfile', JSON.stringify(userProfile));
        } catch (error) {
            console.error('Failed to save user profile to localStorage', error);
        }
    }, [userProfile]);
    
    // Timer logic lifted from Home.tsx
    useEffect(() => {
        let intervalId: number | undefined;

        if (isClockedIn && !isPaused && clockInTime) {
            intervalId = window.setInterval(() => {
                const now = new Date();
                const elapsed = Math.floor((now.getTime() - clockInTime.getTime() - totalPausedDuration) / 1000);
                setElapsedTime(elapsed);
            }, 1000);
        }

        return () => {
            clearInterval(intervalId);
        };
    }, [isClockedIn, isPaused, clockInTime, totalPausedDuration]);

    const handleProfileUpdate = (newProfile: UserProfile) => {
        setUserProfile(newProfile);
    };

    // Clock handlers lifted from Home.tsx
    const handleClockIn = () => {
        const now = new Date();
        setIsClockedIn(true);
        setIsPaused(false);
        setClockInTime(now);
        setElapsedTime(0);
        setTotalPausedDuration(0);
        setPauseTime(null);
        setLastAction({ type: 'Clocked In', time: now });
    };

    const handleClockOut = () => {
        setIsClockedIn(false);
        setIsPaused(false);
        setLastAction({ type: 'Clocked Out', time: new Date(), duration: elapsedTime });
        setClockInTime(null);
        setPauseTime(null);
    };

    const handlePause = () => {
        setIsPaused(true);
        setPauseTime(new Date());
        setLastAction({ type: 'Paused', time: new Date() });
    };

    const handleResume = () => {
        if (pauseTime) {
            const now = new Date();
            const pausedDuration = now.getTime() - pauseTime.getTime();
            setTotalPausedDuration(prev => prev + pausedDuration);
        }
        setIsPaused(false);
        setPauseTime(null);
        setLastAction({ type: 'Resumed', time: new Date() });
    };

    const renderView = () => {
        switch (activeView) {
            case 'Home':
                return <Home 
                    isClockedIn={isClockedIn}
                    isPaused={isPaused}
                    elapsedTime={elapsedTime}
                    lastAction={lastAction}
                    onClockIn={handleClockIn}
                    onClockOut={handleClockOut}
                    onPause={handlePause}
                    onResume={handleResume}
                />;
            case 'My Attendance':
                return <MyAttendance />;
            case 'Team':
                return <Team />;
            case 'Reports':
                return <Reports />;
            case 'Settings':
                return <Settings userProfile={userProfile} onUpdateProfile={handleProfileUpdate} />;
            default:
                return <MyAttendance />;
        }
    };

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    return (
        <div className="relative min-h-screen w-full overflow-hidden">
            <Sidebar 
                activeView={activeView}
                setActiveView={setActiveView}
                isSidebarOpen={isSidebarOpen}
                toggleSidebar={toggleSidebar}
            />
            <div className={`relative flex min-h-screen flex-col transition-all duration-300 ${isSidebarOpen ? 'pl-20 md:pl-64' : 'pl-20'}`}>
                <Header 
                    userProfile={userProfile} 
                    setActiveView={setActiveView} 
                />
                <main className="flex flex-1 flex-col p-4 pt-24 md:p-8 md:pt-28">
                    {renderView()}
                </main>
            </div>
        </div>
    );
};

export default App;