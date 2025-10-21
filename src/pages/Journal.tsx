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
        <div className="min-h-screen bg-gradient-to-br from-green-100 via-emerald-50 to-teal-50 p-4 md:p-8">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-6xl mx-auto"
            >
                <Link to="/">
                    <motion.button
                        className="mb-6 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg text-green-600 font-semibold"
                        whileHover={{ scale: 1.05, x: -5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        ← Back to Home
                    </motion.button>
                </Link>

                <motion.div
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-5xl md:text-6xl font-bold text-green-600 mb-4">
                        Mindful Journal
                    </h1>
                    <p className="text-xl text-gray-700">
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
                            className="w-full mb-6 py-4 bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold text-lg rounded-xl shadow-lg"
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => setIsWriting(!isWriting)}
                        >
                            {isWriting ? '📖 View Entries' : '✍️ New Entry'}
                        </motion.button>

                        {isWriting ? (
                            <motion.div
                                className="bg-white rounded-xl shadow-2xl p-8"
                                initial={{ scale: 0.9, opacity: 0, rotateX: -15 }}
                                animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                                transition={{ duration: 0.5 }}
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                <input
                                    type="text"
                                    placeholder="Entry title..."
                                    className="w-full text-2xl font-bold mb-4 px-4 py-2 border-b-2 border-green-200 focus:border-green-400 outline-none"
                                />
                                <textarea
                                    placeholder="Write your thoughts..."
                                    className="w-full h-64 p-4 border-2 border-green-100 rounded-lg focus:border-green-300 outline-none resize-none"
                                />
                                <motion.button
                                    className="mt-4 px-8 py-3 bg-green-500 text-white font-semibold rounded-lg"
                                    whileHover={{ scale: 1.05, backgroundColor: '#22c55e' }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    Save Entry
                                </motion.button>
                            </motion.div>
                        ) : (
                            <div className="space-y-4">
                                {entries.map((entry, index) => (
                                    <motion.div
                                        key={entry.id}
                                        className="bg-white rounded-xl shadow-lg p-6 cursor-pointer"
                                        initial={{ x: -30, opacity: 0, rotateY: -10 }}
                                        animate={{ x: 0, opacity: 1, rotateY: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        whileHover={{
                                            x: 10,
                                            scale: 1.02,
                                            rotateY: 2,
                                            boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                                        }}
                                        style={{ transformStyle: 'preserve-3d' }}
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <motion.div
                                                    className="text-3xl mb-2"
                                                    whileHover={{ scale: 1.2, rotate: 360 }}
                                                    transition={{ duration: 0.5 }}
                                                >
                                                    📝
                                                </motion.div>
                                                <h3 className="font-bold text-xl text-gray-800 mb-2">
                                                    {entry.title}
                                                </h3>
                                                <p className="text-gray-600 mb-2">{entry.preview}</p>
                                                <span className="text-sm text-green-600 font-semibold">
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
                        <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                            <h3 className="font-bold text-xl text-gray-800 mb-4">
                                ✨ Daily Prompts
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
