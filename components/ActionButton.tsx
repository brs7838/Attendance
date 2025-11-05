import React from 'react';
import { Icon } from './Icon';

interface ActionButtonProps {
  label: string;
  iconPath: string;
  onClick: () => void;
  disabled?: boolean;
  isPrimary?: boolean;
}

const ActionButton: React.FC<ActionButtonProps> = ({ label, iconPath, onClick, disabled, isPrimary }) => {
  const primaryClasses = isPrimary 
    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40' 
    : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white';
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        group relative flex w-full items-center justify-center gap-3 rounded-full
        px-8 py-4 text-lg font-semibold
        transition-all duration-300 ease-in-out
        focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-gray-900
        disabled:cursor-not-allowed disabled:bg-gray-500/10 disabled:text-gray-500 disabled:shadow-none
        active:scale-95
        hover:-translate-y-0.5
        sm:w-auto
        ${primaryClasses}
      `}
    >
      <Icon path={iconPath} className="h-6 w-6" />
      <span>{label}</span>
    </button>
  );
};

export default ActionButton;