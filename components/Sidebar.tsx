import React from 'react';
import { Icon } from './Icon';

interface SidebarProps {
    activeView: string;
    setActiveView: (view: string) => void;
    isSidebarOpen: boolean;
    toggleSidebar: () => void;
}

const menuItems = [
  { name: 'Home', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { name: 'My Attendance', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
  { name: 'Team', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
  { name: 'Reports', icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
  { name: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924-1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z' },
];

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, isSidebarOpen, toggleSidebar }) => {
    return (
        <aside className={`fixed inset-y-0 left-0 z-20 flex flex-col items-stretch space-y-8 border-r border-white/10 bg-black/20 p-4 shadow-2xl backdrop-blur-lg transition-all duration-300 md:p-6 animate-slide-in-left ${isSidebarOpen ? 'w-20 md:w-64' : 'w-20'}`}>
            <div className="flex h-10 shrink-0 items-center justify-end">
                <button 
                    onClick={toggleSidebar} 
                    className="hidden rounded-lg p-2 text-gray-400 transition-colors hover:bg-white/10 hover:text-white md:block"
                    aria-label={isSidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
                >
                    <Icon path={isSidebarOpen ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"} className="h-6 w-6" />
                </button>
            </div>
            <nav className="flex h-full flex-col">
                <ul className="space-y-4">
                    {menuItems.map((item) => (
                        <li key={item.name}>
                            <button onClick={() => setActiveView(item.name)} className={`group flex w-full items-center justify-center gap-4 rounded-lg p-3 transition-colors duration-200 md:justify-start ${isSidebarOpen ? 'md:py-2 md:px-3' : ''} ${activeView === item.name ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
                                <Icon path={item.icon} className="h-6 w-6 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
                                {isSidebarOpen && <span className="hidden font-medium md:block">{item.name}</span>}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className={`mt-auto w-full border-t border-white/10 pt-4 text-center text-xs text-gray-500 ${isSidebarOpen ? 'hidden md:block' : 'hidden'}`}>
                <p>&copy; 2024 Aura UI Inc.</p>
            </div>
        </aside>
    );
};
export default Sidebar;