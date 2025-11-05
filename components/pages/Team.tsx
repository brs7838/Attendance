import React, { useState, useEffect, useRef } from 'react';
import { Icon } from '../Icon';

// --- MOCK DATA ---
const currentUser = { id: 'user_1', name: 'Alex Johnson', image: 'https://picsum.photos/100' };

const teamMembers = [
    { id: 'user_2', name: 'Adarsh Thakur', image: 'https://randomuser.me/api/portraits/men/62.jpg', online: true, lastMessage: 'On it, will update you soon.', lastMessageTime: '10:42 AM' },
    { id: 'user_3', name: 'Gaurav Maurya', image: 'https://randomuser.me/api/portraits/men/63.jpg', online: false, lastMessage: 'Can you review my latest commit?', lastMessageTime: 'Yesterday' },
    { id: 'user_4', name: 'Harsh Jangid', image: 'https://randomuser.me/api/portraits/men/64.jpg', online: true, lastMessage: 'Meeting invite sent.', lastMessageTime: '9:15 AM' },
];

const initialConversations: { [key: string]: { senderId: string; text: string; timestamp: string }[] } = {
    'user_1_user_2': [
        { senderId: 'user_1', text: 'Hey Adarsh, what\'s the status on the login page bug?', timestamp: '10:40 AM' },
        { senderId: 'user_2', text: 'Hi Alex! I\'ve identified the issue. Working on a fix now.', timestamp: '10:41 AM' },
        { senderId: 'user_1', text: 'Great, let me know if you need any help.', timestamp: '10:41 AM' },
        { senderId: 'user_2', text: 'On it, will update you soon.', timestamp: '10:42 AM' },
    ],
    'user_1_user_3': [
        { senderId: 'user_3', text: 'Can you review my latest commit?', timestamp: 'Yesterday' },
        { senderId: 'user_1', text: 'Sure, I will take a look this afternoon.', timestamp: 'Yesterday' },
    ],
    'user_1_user_4': [
        { senderId: 'user_4', text: 'Meeting invite sent.', timestamp: '9:15 AM' },
        { senderId: 'user_1', text: 'Accepted. See you there.', timestamp: '9:16 AM' },
    ],
};
// --- END MOCK DATA ---

const Team: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedChatId, setSelectedChatId] = useState(teamMembers.length > 0 ? teamMembers[0].id : '');
    const [conversations, setConversations] = useState(initialConversations);
    const [messages, setMessages] = useState<{ senderId: string; text: string; timestamp: string }[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(scrollToBottom, [messages]);
    
    useEffect(() => {
        if (!selectedChatId) return;
        const getConversationKey = (userId1: string, userId2: string) => {
            return [userId1, userId2].sort().join('_');
        }
        const key = getConversationKey(currentUser.id, selectedChatId);
        setMessages(conversations[key] || []);
    }, [selectedChatId, conversations]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === '' || !selectedChatId) return;

        const getConversationKey = (userId1: string, userId2: string) => {
            return [userId1, userId2].sort().join('_');
        }
        const key = getConversationKey(currentUser.id, selectedChatId);

        const updatedMessages = [
            ...(conversations[key] || []),
            {
                senderId: currentUser.id,
                text: newMessage,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
        ];

        setConversations(prev => ({
            ...prev,
            [key]: updatedMessages
        }));
        setNewMessage('');
    };

    const selectedChatUser = teamMembers.find(u => u.id === selectedChatId);
    const filteredTeamMembers = teamMembers.filter(member => member.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="flex flex-1 flex-col">
            <div className="flex flex-1 w-full animate-fade-in-up rounded-2xl border border-white/10 bg-black/20 shadow-2xl backdrop-blur-lg overflow-hidden">
                {/* Left Panel: User List */}
                <div className="w-full md:w-1/3 xl:w-1/4 flex flex-col border-r border-white/10">
                    <div className="p-4 border-b border-white/10">
                        <div className="relative">
                            <Icon path="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search team..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full rounded-full bg-black/30 py-2 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                            />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {filteredTeamMembers.map(user => (
                            <button
                                key={user.id}
                                onClick={() => setSelectedChatId(user.id)}
                                className={`flex w-full items-center gap-4 p-4 text-left transition-colors duration-200 ${selectedChatId === user.id ? 'bg-white/10' : 'hover:bg-white/5'}`}
                            >
                                <div className="relative">
                                    <img src={user.image} alt={user.name} className="h-12 w-12 rounded-full object-cover" />
                                    {user.online && <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-gray-800"></span>}
                                </div>
                                <div className="w-full overflow-hidden">
                                    <div className="flex justify-between items-center">
                                        <p className="font-semibold text-white truncate">{user.name}</p>
                                        <p className="text-xs text-gray-400 flex-shrink-0">{user.lastMessageTime}</p>
                                    </div>
                                    <p className="text-sm text-gray-400 truncate">{user.lastMessage}</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Panel: Chat Window */}
                {selectedChatUser ? (
                    <div className="hidden md:flex w-2/3 xl:w-3/4 flex-col">
                        {/* Chat Header */}
                        <div className="flex items-center gap-4 border-b border-white/10 p-4 shadow-md">
                            <img src={selectedChatUser.image} alt={selectedChatUser.name} className="h-12 w-12 rounded-full object-cover" />
                            <div>
                                <p className="text-lg font-semibold text-white">{selectedChatUser.name}</p>
                                <p className="text-sm text-gray-400">{selectedChatUser.online ? 'Online' : 'Offline'}</p>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4">
                            {messages.map((msg, index) => (
                                <div key={index} className={`flex items-end gap-3 ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                                    {msg.senderId !== currentUser.id && <img src={selectedChatUser.image} alt={selectedChatUser.name} className="h-8 w-8 rounded-full object-cover" />}
                                    <div className={`max-w-md rounded-2xl px-4 py-2 animate-fade-in-up ${msg.senderId === currentUser.id ? 'rounded-br-none bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'rounded-bl-none bg-gray-700 text-white'}`} style={{animationDelay: `${index * 50}ms`}}>
                                        <p>{msg.text}</p>
                                        <p className="mt-1 text-right text-xs opacity-60">{msg.timestamp}</p>
                                    </div>
                                    {msg.senderId === currentUser.id && <img src={currentUser.image} alt={currentUser.name} className="h-8 w-8 rounded-full object-cover" />}
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Message Input */}
                        <div className="border-t border-white/10 p-4">
                            <form onSubmit={handleSendMessage} className="flex items-center gap-4">
                                <input
                                    type="text"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    placeholder="Type a message..."
                                    className="w-full rounded-full bg-black/30 py-3 px-5 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                                    autoComplete="off"
                                />
                                <button type="submit" className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white transition-transform duration-200 hover:scale-110 active:scale-95 disabled:bg-gray-600" disabled={!newMessage.trim()}>
                                    <Icon path="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" className="h-6 w-6" />
                                </button>
                            </form>
                        </div>
                    </div>
                ) : (
                    <div className="hidden md:flex flex-1 items-center justify-center">
                        <p className="text-gray-400">Select a conversation to start chatting</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Team;