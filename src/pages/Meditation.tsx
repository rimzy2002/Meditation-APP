import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

const Meditation = () => {
    const [selectedSession, setSelectedSession] = useState<any>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [timeRemaining, setTimeRemaining] = useState(0);
    const [showAlarm, setShowAlarm] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: 30,
            rotateX: -20,
        },
        visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            transition: {
                duration: 0.6,
            },
        },
    };

    const meditationSessions = [
        { name: "Morning Mindfulness", duration: 10, level: "Beginner" },
        { name: "Deep Relaxation", duration: 20, level: "Intermediate" },
        { name: "Body Scan", duration: 15, level: "All Levels" },
        { name: "Loving Kindness", duration: 12, level: "Beginner" },
        { name: "Chakra Meditation", duration: 25, level: "Advanced" },
        { name: "Sleep Meditation", duration: 30, level: "All Levels" },
    ];

    useEffect(() => {
        if (isPlaying && timeRemaining > 0) {
            timerRef.current = setInterval(() => {
                setTimeRemaining((prev) => {
                    if (prev <= 1) {
                        setIsPlaying(false);
                        setShowAlarm(true);
                        playAlarmSound();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        }

        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, [isPlaying, timeRemaining]);

    const playAlarmSound = () => {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 528;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 2);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 2);

        setTimeout(() => {
            const osc2 = audioContext.createOscillator();
            const gain2 = audioContext.createGain();
            osc2.connect(gain2);
            gain2.connect(audioContext.destination);
            osc2.frequency.value = 528;
            osc2.type = 'sine';
            gain2.gain.setValueAtTime(0.3, audioContext.currentTime);
            gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 2);
            osc2.start(audioContext.currentTime);
            osc2.stop(audioContext.currentTime + 2);
        }, 500);
    };

    const handleSessionClick = (session: any) => {
        setSelectedSession(session);
        setTimeRemaining(session.duration * 60); // Convert minutes to seconds
        setIsPlaying(false);
        setShowAlarm(false);
    };

    const handleBackToSessions = () => {
        setSelectedSession(null);
        setIsPlaying(false);
        setTimeRemaining(0);
        setShowAlarm(false);
    };

    const togglePlayPause = () => {
        setIsPlaying(!isPlaying);
        setShowAlarm(false);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = selectedSession ? ((selectedSession.duration * 60 - timeRemaining) / (selectedSession.duration * 60)) * 100 : 0;

    return (
        <div className="min-h-screen relative overflow-hidden bg-[#fafafa] flex flex-col p-4 sm:p-8 perspective-1000">
            {/* Animated Background Gradients */}
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-300/40 mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '8s' }}></div>
            <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-pink-300/40 mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '10s' }}></div>
            <div className="absolute bottom-[-20%] left-[20%] w-[50vw] h-[50vw] rounded-full bg-purple-300/40 mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '12s' }}></div>

            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="max-w-6xl w-full mx-auto relative z-10"
            >
                <Link to="/">
                    <motion.button
                        className="mb-8 px-6 py-2.5 bg-white/60 backdrop-blur-md rounded-full shadow-sm border border-white/80 text-purple-700 font-bold tracking-wide flex items-center gap-2 hover:bg-white/80 transition-colors"
                        whileHover={{ scale: 1.05, x: -5 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        Back to Home
                    </motion.button>
                </Link>

                <motion.div variants={itemVariants} className="text-center mb-16">
                    <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-pink-600 mb-6 drop-shadow-sm pb-2">
                        Meditation
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-700 font-medium">
                        Find your inner peace through guided meditation
                    </p>
                </motion.div>

                <AnimatePresence mode="wait">
                    {!selectedSession ? (
                        <motion.div
                            key="sessions"
                            variants={itemVariants}
                            initial="hidden"
                            animate="visible"
                            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.3 } }}
                        >
                            <h2 className="text-3xl font-extrabold text-gray-800 mb-8 text-center tracking-tight">
                                Guided Sessions
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {meditationSessions.map((session, index) => (
                                    <motion.div
                                        key={session.name}
                                        className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2rem] shadow-xl p-8 cursor-pointer relative overflow-hidden group"
                                        whileHover={{
                                            y: -10,
                                            rotateY: 3,
                                            scale: 1.05,
                                            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                                        }}
                                        whileTap={{ scale: 0.98 }}
                                        style={{ transformStyle: 'preserve-3d' }}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        onClick={() => handleSessionClick(session)}
                                    >
                                        <motion.div
                                            className="text-4xl mb-4"
                                            whileHover={{ scale: 1.2, rotate: 360 }}
                                            transition={{ duration: 0.6 }}
                                        >
                                            🧘‍♀️
                                        </motion.div>
                                        <h3 className="font-bold text-xl text-gray-800 mb-2">
                                            {session.name}
                                        </h3>
                                        <p className="text-purple-600 font-semibold mb-2">
                                            {session.duration} min
                                        </p>
                                        <span className="inline-block px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm">
                                            {session.level}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="timer"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="max-w-2xl mx-auto"
                        >
                            <motion.button
                                className="mb-6 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg text-purple-600 font-semibold"
                                whileHover={{ scale: 1.05, x: -5 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleBackToSessions}
                            >
                                ← Back to Sessions
                            </motion.button>

                            <div className="bg-white/60 backdrop-blur-2xl border border-white/80 rounded-[3rem] shadow-2xl p-8 md:p-16 relative overflow-hidden">
                                <h2 className="text-4xl font-extrabold text-gray-800 mb-2 text-center tracking-tight">
                                    {selectedSession.name}
                                </h2>
                                <p className="text-purple-600 font-bold text-lg mb-12 text-center uppercase tracking-widest">
                                    {selectedSession.level}
                                </p>

                                <div className="flex flex-col items-center mb-8">
                                    <motion.div
                                        className="relative mb-6"
                                        animate={{
                                            scale: isPlaying ? [1, 1.05, 1] : 1,
                                        }}
                                        transition={{
                                            duration: 2,
                                            repeat: isPlaying ? Infinity : 0,
                                        }}
                                    >
                                        <svg className="w-64 h-64 transform -rotate-90">
                                            <circle
                                                cx="128"
                                                cy="128"
                                                r="120"
                                                stroke="#e9d5ff"
                                                strokeWidth="8"
                                                fill="none"
                                            />
                                            <motion.circle
                                                cx="128"
                                                cy="128"
                                                r="120"
                                                stroke="url(#gradient)"
                                                strokeWidth="8"
                                                fill="none"
                                                strokeLinecap="round"
                                                initial={{ strokeDasharray: "0 753" }}
                                                animate={{ strokeDasharray: `${(progress / 100) * 753} 753` }}
                                                transition={{ duration: 0.5 }}
                                            />
                                            <defs>
                                                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                    <stop offset="0%" stopColor="#a855f7" />
                                                    <stop offset="100%" stopColor="#ec4899" />
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="text-center">
                                                <div className="text-5xl font-bold text-purple-600 mb-2">
                                                    {formatTime(timeRemaining)}
                                                </div>
                                                <div className="text-gray-500 text-sm">
                                                    {isPlaying ? 'In Progress' : 'Ready to Start'}
                                                </div>
                                            </div>
                                        </div>

                                        {isPlaying && (
                                            <>
                                                <motion.div
                                                    className="absolute inset-0 rounded-full border-4 border-purple-300"
                                                    initial={{ scale: 1, opacity: 0.6 }}
                                                    animate={{ scale: 1.3, opacity: 0 }}
                                                    transition={{ duration: 2, repeat: Infinity }}
                                                />
                                                <motion.div
                                                    className="absolute inset-0 rounded-full border-4 border-pink-300"
                                                    initial={{ scale: 1, opacity: 0.6 }}
                                                    animate={{ scale: 1.3, opacity: 0 }}
                                                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                                                />
                                            </>
                                        )}
                                    </motion.div>

                                    <motion.button
                                        className="px-12 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-xl rounded-full shadow-lg"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={togglePlayPause}
                                    >
                                        {isPlaying ? '⏸️ Pause' : '▶️ Start'}
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Alarm Modal */}
                <AnimatePresence>
                    {showAlarm && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                            onClick={() => setShowAlarm(false)}
                        >
                            <motion.div
                                initial={{ scale: 0.5, rotateY: -180 }}
                                animate={{ scale: 1, rotateY: 0 }}
                                exit={{ scale: 0.5, rotateY: 180 }}
                                className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <motion.div
                                    animate={{
                                        scale: [1, 1.2, 1],
                                        rotate: [0, 10, -10, 0],
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        repeat: Infinity,
                                        repeatDelay: 0.5,
                                    }}
                                    className="text-7xl mb-6"
                                >
                                    🔔
                                </motion.div>
                                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                                    Session Complete!
                                </h2>
                                <p className="text-lg text-gray-600 mb-6">
                                    Well done! You've completed your {selectedSession?.name} meditation.
                                </p>
                                <motion.button
                                    className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-full"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => {
                                        setShowAlarm(false);
                                        handleBackToSessions();
                                    }}
                                >
                                    Done
                                </motion.button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default Meditation;
