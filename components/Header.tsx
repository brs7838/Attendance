import React, { useState, useRef, useEffect } from 'react';
import { Icon } from './Icon';
import { UserProfile } from '../App';

interface HeaderProps {
    userProfile: UserProfile;
    setActiveView: (view: string) => void;
}

const Header: React.FC<HeaderProps> = ({ userProfile, setActiveView }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [dropdownRef]);

  return (
    <header className="absolute top-0 right-0 z-10 w-auto p-4 md:p-6 animate-slide-in-down">
        <div className="relative" ref={dropdownRef}>
            <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-3 rounded-full p-2 pr-4 transition-colors duration-200 bg-black/20 hover:bg-white/10 border border-transparent hover:border-white/10"
            >
                <img
                    src={userProfile.image}
                    alt={userProfile.name}
                    className="h-10 w-10 rounded-full border-2 border-white/20 object-cover"
                />
                <span className="hidden font-medium text-white md:block">{userProfile.name}</span>
                <Icon path="M19 9l-7 7-7-7" className="h-5 w-5 text-white/70 hidden md:block" />
            </button>
            {isDropdownOpen && (
                <div className="absolute top-full right-0 mt-3 w-64 origin-top-right rounded-2xl border border-white/10 bg-black/50 p-4 shadow-2xl backdrop-blur-lg animate-dropdown-in">
                    <div className="flex items-center gap-4 border-b border-white/10 pb-4">
                       <img
                            src={userProfile.image}
                            alt={userProfile.name}
                            className="h-12 w-12 rounded-full border-2 border-white/20 object-cover"
                        />
                        <div>
                            <p className="font-semibold text-white truncate">{userProfile.name}</p>
                            <p className="text-sm text-gray-400 truncate">{userProfile.designation}</p>
                        </div>
                    </div>
                    <ul className="mt-4 space-y-2">
                        <li>
                            <button
                                onClick={() => {
                                    setActiveView('Settings');
                                    setIsDropdownOpen(false);
                                }}
                                className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
                            >
                                <Icon path="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924-1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" className="h-5 w-5" />
                                <span>Profile Settings</span>
                            </button>
                        </li>
                        <li>
                             <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-gray-300 transition-colors hover:bg-white/10 hover:text-white">
                                <Icon path="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" className="h-5 w-5" />
                                <span>Logout</span>
                            </button>
                        </li>
                    </ul>
                </div>
            )}
        </div>
    </header>
  );
};
export default Header;