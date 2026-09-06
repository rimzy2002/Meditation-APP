import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';

const Journal = () => {
    const [entries, setEntries] = useState([
        { id: 1, date: "Today", title: "Morning Reflection", preview: "Started the day with meditation..." },
        { id: 2, date: "Yesterday", title: "Gratitude Practice", preview: "Three things I'm grateful for..." },
    ]);
    const [isWriting, setIsWriting] = useState(false);

    const prompts = [
        "What am I grateful for today?",
        "How did I show kindness to myself?",
        "What brought me peace today?",
        "What would I like to let go of?",
    ];

    return (
        <div className="min-h-screen relative overflow-hidden bg-[#fafafa] flex flex-col p-4 sm:p-8 perspective-1000">
            {/* Animated Background Gradients */}
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-300/40 mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '8s' }}></div>
            <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-green-300/40 mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '10s' }}></div>
            <div className="absolute bottom-[-20%] left-[20%] w-[50vw] h-[50vw] rounded-full bg-teal-300/40 mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '12s' }}></div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-6xl w-full mx-auto relative z-10"
            >
                <Link to="/">
                    <motion.button
                        className="mb-8 px-6 py-2.5 bg-white/60 backdrop-blur-md rounded-full shadow-sm border border-white/80 text-emerald-700 font-bold tracking-wide flex items-center gap-2 hover:bg-white/80 transition-colors"
                        whileHover={{ scale: 1.05, x: -5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        Back to Home
                    </motion.button>
                </Link>

                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 mb-6 drop-shadow-sm pb-2">
                        Mindful Journal
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-700 font-medium">
                        Reflect, grow, and track your mindfulness journey
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <motion.div
                        className="lg:col-span-2"
                        initial={{ x: -50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                    >
                        <motion.button
                            className="w-full mb-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-extrabold text-xl rounded-2xl shadow-lg border border-white/20"
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setIsWriting(!isWriting)}
                        >
                            {isWriting ? '📖 View Entries' : '✍️ New Entry'}
                        </motion.button>

                        {isWriting ? (
                            <motion.div
                                className="bg-white/60 backdrop-blur-2xl border border-white/80 rounded-[2rem] shadow-2xl p-8"
                                initial={{ scale: 0.9, opacity: 0, rotateX: -15 }}
                                animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                                transition={{ duration: 0.5 }}
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                <input
                                    type="text"
                                    placeholder="Entry title..."
                                    className="w-full bg-transparent text-2xl font-bold mb-6 px-4 py-3 border-b-2 border-emerald-200 focus:border-emerald-500 outline-none text-gray-800 placeholder-gray-400 transition-colors"
                                />
                                <textarea
                                    placeholder="Write your thoughts..."
                                    className="w-full bg-white/50 backdrop-blur-sm h-64 p-6 border-2 border-emerald-100 rounded-2xl focus:border-emerald-400 outline-none resize-none text-gray-800 text-lg shadow-inner placeholder-gray-400 transition-colors"
                                />
                                <motion.button
                                    className="mt-6 px-8 py-4 bg-emerald-600 text-white font-bold rounded-xl shadow-lg"
                                    whileHover={{ scale: 1.05, backgroundColor: '#059669' }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Save Entry
                                </motion.button>
                            </motion.div>
                        ) : (
                            <div className="space-y-6">
                                {entries.map((entry, index) => (
                                    <motion.div
                                        key={entry.id}
                                        className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2rem] shadow-xl p-8 cursor-pointer relative overflow-hidden group"
                                        initial={{ x: -30, opacity: 0, rotateY: -10 }}
                                        animate={{ x: 0, opacity: 1, rotateY: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        whileHover={{
                                            x: 10,
                                            scale: 1.02,
                                            rotateY: 2,
                                            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                                        }}
                                        style={{ transformStyle: 'preserve-3d' }}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <motion.div
                                                    className="text-4xl mb-4"
                                                    whileHover={{ scale: 1.2, rotate: 360 }}
                                                    transition={{ duration: 0.5 }}
                                                >
                                                    📝
                                                </motion.div>
                                                <h3 className="font-extrabold text-2xl text-gray-800 mb-2 tracking-tight">
                                                    {entry.title}
                                                </h3>
                                                <p className="text-gray-600 mb-4 text-lg font-medium">{entry.preview}</p>
                                                <span className="inline-block px-4 py-1.5 bg-emerald-100 text-emerald-700 font-bold rounded-full text-sm">
                                                    {entry.date}
                                                </span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="bg-white/60 backdrop-blur-2xl border border-white/80 rounded-[2rem] shadow-xl p-8 sticky top-8">
                            <h3 className="font-extrabold text-2xl text-gray-800 mb-6 tracking-tight flex items-center gap-2">
                                <span className="text-3xl">✨</span> Daily Prompts
                            </h3>
                            <div className="space-y-3">
                                {prompts.map((prompt, index) => (
                                    <motion.div
                                        key={index}
                                        className="p-4 bg-green-50 rounded-lg cursor-pointer"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 + index * 0.1 }}
                                        whileHover={{
                                            scale: 1.05,
                                            backgroundColor: '#d1fae5',
                                            x: 5,
                                        }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <p className="text-gray-700">{prompt}</p>
                                    </motion.div>
                                ))}
                            </div>

                            <motion.div
                                className="mt-6 p-4 bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg text-white"
                                animate={{
                                    boxShadow: [
                                        "0 0 20px rgba(52, 211, 153, 0.3)",
                                        "0 0 40px rgba(52, 211, 153, 0.5)",
                                        "0 0 20px rgba(52, 211, 153, 0.3)",
                                    ]
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <p className="text-sm font-semibold mb-2">🔥 Streak</p>
                                <p className="text-3xl font-bold">7 Days</p>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default Journal;
