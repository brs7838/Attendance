import React, { useState, useMemo } from 'react';
import { Icon } from '../Icon';

// --- MOCK DATA GENERATION ---

const isWeekendHoliday = (date: Date): boolean => {
    const dayOfWeek = date.getDay();
    const dayOfMonth = date.getDate();
    
    if (dayOfWeek === 0) return true; // Sunday
    if (dayOfWeek === 6) { // Saturday
        if (dayOfMonth > 7 && dayOfMonth <= 14) return true; // 2nd Saturday
        if (dayOfMonth > 21 && dayOfMonth <= 28) return true; // 4th Saturday
    }
    return false;
};

const generateMockAttendanceData = (): { [key: string]: 'Present' | 'Absent' } => {
    const data: { [key: string]: 'Present' | 'Absent' } = {};
    const today = new Date();
    
    // Generate data for the current month and 2 previous months
    for (let i = 0; i < 3; i++) {
        const dateIterator = new Date(today.getFullYear(), today.getMonth() - i, 1);
        const year = dateIterator.getFullYear();
        const month = dateIterator.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        for (let day = 1; day <= daysInMonth; day++) {
            const currentDate = new Date(year, month, day);
            if (currentDate > today) continue;
            if (isWeekendHoliday(currentDate)) continue;

            const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            // Randomly assign status (e.g., ~85% present, ~15% absent)
            data[dateKey] = Math.random() > 0.15 ? 'Present' : 'Absent';
        }
    }
    return data;
};
// --- END MOCK DATA ---

const calculateMonthStats = (date: Date, attendanceData: { [key: string]: 'Present' | 'Absent' }) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let present = 0, absent = 0, holidays = 0, longestStreak = 0, currentStreak = 0;

    for (let day = 1; day <= daysInMonth; day++) {
        const currentDate = new Date(year, month, day);
        const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        
        if (isWeekendHoliday(currentDate)) {
            holidays++;
            currentStreak = 0;
        } else {
            const status = attendanceData[dateKey];
            if (status === 'Present') {
                present++;
                currentStreak++;
            } else if (status === 'Absent') {
                absent++;
                currentStreak = 0;
            } else {
                currentStreak = 0; // Reset for days with no data
            }
        }
        if (currentStreak > longestStreak) {
            longestStreak = currentStreak;
        }
    }
    const workingDays = daysInMonth - holidays;
    const attendancePercentage = workingDays > 0 ? Math.round((present / workingDays) * 100) : 0;

    return { present, absent, holidays, workingDays, attendancePercentage, longestStreak };
};

const StatCard = ({ title, value, colorClass, iconPath }: { title: string; value: number; colorClass: string; iconPath: string; }) => (
    <div className="flex flex-1 flex-col items-center justify-center rounded-2xl bg-black/30 p-4 text-center">
        <div className={`flex items-center justify-center h-12 w-12 rounded-full mb-3 ${colorClass}`}>
            <Icon path={iconPath} className="h-6 w-6 text-white" />
        </div>
        <p className="text-3xl font-bold text-white">{value}</p>
        <p className="text-sm text-white/70">{title}</p>
    </div>
);

const ProgressChart = ({ percentage }: { percentage: number }) => {
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className="relative h-40 w-40">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 140 140">
                <circle cx="70" cy="70" r={radius} className="stroke-current text-white/10" strokeWidth="10" fill="transparent" />
                <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    className="stroke-current text-purple-500"
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
                />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold text-white">{percentage}</span>
                <span className="text-xl font-medium text-white/70">%</span>
            </div>
        </div>
    );
};


const Reports: React.FC = () => {
    const [attendanceData] = useState(() => generateMockAttendanceData());
    const [currentDate, setCurrentDate] = useState(new Date());

    const report = useMemo(() => {
        const currentMonthStats = calculateMonthStats(currentDate, attendanceData);
        const prevMonthDate = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
        const prevMonthStats = calculateMonthStats(prevMonthDate, attendanceData);
        const percentageChange = currentMonthStats.attendancePercentage - prevMonthStats.attendancePercentage;
        return { currentMonthStats, percentageChange };
    }, [currentDate, attendanceData]);

    const { currentMonthStats, percentageChange } = report;

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const monthName = currentDate.toLocaleString('default', { month: 'long' });

    const goToPreviousMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const goToNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const getDayClass = (day: number) => {
        const date = new Date(year, month, day);
        const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        
        let classes = 'relative flex h-16 items-center justify-center rounded-lg transition-colors duration-200 text-base ';
        if (isWeekendHoliday(date)) {
             classes += 'bg-blue-500/20 text-blue-300';
        } else if (attendanceData[dateKey] === 'Present') {
            classes += 'bg-green-500/20 text-green-300';
        } else if (attendanceData[dateKey] === 'Absent') {
            classes += 'bg-red-500/20 text-red-300';
        } else {
            classes += 'bg-white/5 text-white/50';
        }
        return classes;
    };

    return (
        <div className="flex flex-1 flex-col animate-fade-in-up">
            <div className="w-full max-w-6xl mx-auto rounded-2xl border border-white/10 bg-black/20 p-6 shadow-2xl backdrop-blur-lg">
                <div className="flex items-center justify-between mb-8">
                    <button onClick={goToPreviousMonth} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                        <Icon path="M15 19l-7-7 7-7" className="h-6 w-6 text-white/80" />
                    </button>
                    <h2 className="text-2xl font-bold text-white tracking-wide">{`${monthName} ${year}`}</h2>
                    <button onClick={goToNextMonth} disabled={new Date(year, month + 1, 1) > new Date()} className="p-2 rounded-full hover:bg-white/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
                        <Icon path="M9 5l7 7-7 7" className="h-6 w-6 text-white/80" />
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    <div className="flex flex-col items-center justify-center rounded-2xl bg-black/30 p-6 text-center">
                        <h3 className="text-xl font-bold text-white mb-4">Monthly Progress</h3>
                        <ProgressChart percentage={currentMonthStats.attendancePercentage} />
                        <div className="flex justify-around w-full mt-6 text-white">
                            <div>
                                <p className="text-2xl font-bold">{currentMonthStats.longestStreak} <span className="text-base font-normal text-white/70">days</span></p>
                                <p className="text-sm text-white/70">Longest Streak</p>
                            </div>
                            <div>
                                <p className={`text-2xl font-bold ${percentageChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                    {percentageChange >= 0 ? '+' : ''}{percentageChange}%
                                </p>
                                <p className="text-sm text-white/70">vs Last Month</p>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <StatCard title="Total Present" value={currentMonthStats.present} colorClass="bg-green-500/50" iconPath="M5 13l4 4L19 7" />
                        <StatCard title="Total Absent" value={currentMonthStats.absent} colorClass="bg-red-500/50" iconPath="M6 18L18 6M6 6l12 12" />
                        <StatCard title="Holidays / Off" value={currentMonthStats.holidays} colorClass="bg-blue-500/50" iconPath="M4.5 20.5l15-15m0 0V8m0-5.5H8" />
                        <StatCard title="Working Days" value={currentMonthStats.workingDays} colorClass="bg-purple-500/50" iconPath="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-2 text-center text-sm font-semibold text-white/50 mb-3">
                    {weekDays.map(day => <div key={day}>{day}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-2">
                    {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`} />)}
                    {Array.from({ length: daysInMonth }).map((_, i) => (
                        <div key={i + 1} className={getDayClass(i + 1)}>
                            <span>{i + 1}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Reports;