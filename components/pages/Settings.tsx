import React, { useState, useRef } from 'react';
import { UserProfile } from '../../App';
import { Icon } from '../Icon';

interface SettingsProps {
    userProfile: UserProfile;
    onUpdateProfile: (newProfile: UserProfile) => void;
}

const Settings: React.FC<SettingsProps> = ({ userProfile, onUpdateProfile }) => {
    const [name, setName] = useState(userProfile.name);
    const [designation, setDesignation] = useState(userProfile.designation);
    const [image, setImage] = useState(userProfile.image);
    const [isSaved, setIsSaved] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        onUpdateProfile({ name, designation, image });
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2500);
    };

    return (
        <div className="flex flex-1 flex-col items-center justify-start pt-8 animate-fade-in-up">
            <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-black/20 p-8 shadow-2xl backdrop-blur-lg">
                <h1 className="mb-8 text-3xl font-bold text-white text-center">Profile Settings</h1>
                
                <div className="flex flex-col items-center space-y-6">
                    <div className="relative group">
                        <img 
                            src={image} 
                            alt="Profile" 
                            className="h-32 w-32 rounded-full object-cover border-4 border-white/20 shadow-lg group-hover:opacity-75 transition-opacity"
                        />
                        <button 
                            onClick={handleImageClick}
                            className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label="Change profile picture"
                        >
                            <Icon path="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z" className="h-8 w-8 text-white" />
                        </button>
                        <input 
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            accept="image/*"
                            className="hidden"
                        />
                    </div>

                    <div className="w-full space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-white/70 mb-2">Full Name</label>
                            <input 
                                type="text"
                                id="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                                placeholder="Enter your full name"
                            />
                        </div>
                        <div>
                            <label htmlFor="designation" className="block text-sm font-medium text-white/70 mb-2">Designation</label>
                            <input 
                                type="text"
                                id="designation"
                                value={designation}
                                onChange={(e) => setDesignation(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
                                placeholder="e.g., Senior Developer"
                            />
                        </div>
                    </div>

                    <div className="w-full flex justify-end items-center pt-4">
                        {isSaved && <span className="text-green-400 mr-4 transition-opacity duration-300">Changes saved!</span>}
                        <button
                            onClick={handleSave}
                            className="group relative flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 text-lg font-semibold transition-all duration-300 ease-in-out hover:-translate-y-0.5 shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-gray-900 active:scale-95"
                        >
                            <Icon path="M5 13l4 4L19 7" className="h-6 w-6" />
                            <span>Save Changes</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
