import React from 'react';

const TabBarIcon = ({ d }: { d: string; }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        className="h-7 w-7" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor" 
        strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d={d} />
    </svg>
)

const TabBar: React.FC = () => {
    const tabs = [
        { name: 'World Clock', path: 'M12 21a9 9 0 100-18 9 9 0 000 18z M3.75 9h16.5m-16.5 6h16.5M12 3v18'},
        { name: 'Alarms', path: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
        { name: 'Stopwatch', path: 'M12 6V3m4.25 4.25l2.12-2.12M12 21v-3m-4.25-4.25L5.63 18.37M4 12H1m22 0h-3m-9 9a9 9 0 110-18 9 9 0 010 18z' },
        { name: 'Timers', path: 'M12 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z' },
    ];

    return (
        <footer className="w-full bg-[#1C1C1E] border-t border-gray-700 mt-auto">
            <nav className="flex justify-around items-center h-20">
                {tabs.map((tab) => (
                    <button
                        key={tab.name}
                        className={`flex flex-col items-center justify-center space-y-1 w-full h-full transition-colors ${
                            tab.name === 'Timers' ? 'text-orange-500' : 'text-gray-500 hover:text-gray-300'
                        }`}
                        aria-label={tab.name}
                    >
                        <TabBarIcon d={tab.path}/>
                        <span className="text-xs">{tab.name}</span>
                    </button>
                ))}
            </nav>
        </footer>
    );
};

export default TabBar;
