import React, { useState } from 'react';
import { Icon } from '../Icon';

// Mock attendance data
const attendanceData: { [key: string]: 'Present' | 'Absent' | 'Holiday' } = {
    '2024-07-01': 'Present', '2024-07-02': 'Present', '2024-07-03': 'Present', '2024-07-04': 'Holiday', '2024-07-05': 'Present',
    '2024-07-08': 'Present', '2024-07-09': 'Absent', '2024-07-10': 'Present', '2024-07-11': 'Present', '2024-07-12': 'Present',
    '2024-07-15': 'Present', '2024-07-16': 'Present', '2024-07-17': 'Absent', '2024-07-18': 'Present', '2024-07-19': 'Present',
    '2024-07-22': 'Present', '2024-07-23': 'Present', '2024-07-24': 'Present', '2024-07-25': 'Present', '2024-07-26': 'Present',
    '2024-08-05': 'Present', '2024-08-06': 'Present',
};

const MyAttendance: React.FC = () => {
    const [currentDate, setCurrentDate] = useState(new Date());

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const monthName = currentDate.toLocaleString('default', { month: 'long' });

    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const goToPreviousMonth = () => {
        setCurrentDate(new Date(year, month - 1, 1));
    };

    const goToNextMonth = () => {
        setCurrentDate(new Date(year, month + 1, 1));
    };

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const getDayClass = (day: number) => {
        const today = new Date();
        const date = new Date(year, month, day);
        const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const status = attendanceData[dateKey];
        
        let classes = 'relative flex h-20 items-center justify-center rounded-lg transition-colors duration-200 text-lg';

        if (date > today) {
            classes += ' text-white/30';
        } else {
             classes += ' border text-white/80';
        }

        if (status === 'Present') {
            classes += ' bg-green-500/20 border-green-500/50 hover:bg-green-500/40';
        } else if (status === 'Absent') {
            classes += ' bg-red-500/20 border-red-500/50 hover:bg-red-500/40';
        } else if (status === 'Holiday') {
            classes += ' bg-blue-500/20 border-blue-500/50 hover:bg-blue-500/40';
        } else {
            classes += ' bg-white/5 border-transparent hover:bg-white/10';
        }
        
        if (year === today.getFullYear() && month === today.getMonth() && day === today.getDate()) {
            classes += ' !border-purple-500 ring-2 ring-purple-500/50';
        }

        return classes;
    };
    
    const LegendItem = ({ color, label }: { color: string; label: string }) => (
        <div className="flex items-center gap-2">
            <div className={`h-4 w-4 rounded-full ${color}`}></div>
            <span className="text-sm text-white/70">{label}</span>
        </div>
    );

    return (
        <div className="flex flex-1 flex-col items-center justify-center animate-fade-in-up">
            <div className="w-full max-w-5xl rounded-2xl border border-white/10 bg-black/20 p-6 shadow-2xl backdrop-blur-lg">
                <div className="flex items-center justify-between mb-6">
                    <button onClick={goToPreviousMonth} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                        <Icon path="M15 19l-7-7 7-7" className="h-6 w-6 text-white/80" />
                    </button>
                    <h2 className="text-2xl font-bold text-white tracking-wide">{`${monthName} ${year}`}</h2>
                    <button onClick={goToNextMonth} className="p-2 rounded-full hover:bg-white/10 transition-colors">
                        <Icon path="M9 5l7 7-7 7" className="h-6 w-6 text-white/80" />
                    </button>
                </div>
                <div className="grid grid-cols-7 gap-3 text-center text-base font-semibold text-white/50 mb-4">
                    {weekDays.map(day => <div key={day}>{day}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-3">
                    {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`} />)}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                        const day = i + 1;
                        return (
                             <div key={day} className={getDayClass(day)}>
                                <span>{day}</span>
                            </div>
                        )
                    })}
                </div>
                
                 <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-8 pt-4 border-t border-white/10">
                    <LegendItem color="bg-green-500/50" label="Present" />
                    <LegendItem color="bg-red-500/50" label="Absent" />
                    <LegendItem color="bg-blue-500/50" label="Holiday" />
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 rounded-full border-2 border-purple-500"></div>
                      <span className="text-sm text-white/70">Today</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default MyAttendance;