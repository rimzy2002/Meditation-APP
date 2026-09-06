import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const Breathing = () => {
    const [isBreathing, setIsBreathing] = useState(false);
    const [breathPhase, setBreathPhase] = useState('inhale');
    const [advice, setAdvice] = useState<null | { title: string; icon: string; tips: string[] }>(null);
    const [showTimeUI, setShowTimeUI] = useState(false);
    const [stopwatchSeconds, setStopwatchSeconds] = useState(0);
    const [isPausedTime, setIsPausedTime] = useState(false);

    const handleShowTime = () => {
        setStopwatchSeconds(0);
        setShowTimeUI(true);
        setIsPausedTime(false);
    };

    const handlePast = () => {
        setStopwatchSeconds(0);
        setIsPausedTime(true);
    };

    const handleContinue = () => {
        setIsPausedTime(false);
    };

    useEffect(() => {
        if (!showTimeUI || isPausedTime) return;
        const id = setInterval(() => {
            setStopwatchSeconds((s) => s + 1);
        }, 1000);
        return () => clearInterval(id);
    }, [showTimeUI, isPausedTime]);

    const formatStopwatch = (total: number) => {
        const hrs = Math.floor(total / 3600);
        const mins = Math.floor((total % 3600) / 60);
        const secs = total % 60;
        const hh = String(hrs).padStart(2, '0');
        const mm = String(mins).padStart(2, '0');
        const ss = String(secs).padStart(2, '0');
        return `${hh}:${mm}:${ss}`;
    };

    useEffect(() => {
        if (!isBreathing) return;

        const phases = ['inhale', 'hold', 'exhale', 'hold'];
        const durations = [4000, 2000, 4000, 2000];
        let currentPhase = 0;

        const cycleBreath = () => {
            setBreathPhase(phases[currentPhase]);
            currentPhase = (currentPhase + 1) % phases.length;
        };

        const intervals = setInterval(() => {
            cycleBreath();
        }, durations[currentPhase]);

        return () => clearInterval(intervals);
    }, [isBreathing, breathPhase]);

    const getBreathScale = () => {
        switch (breathPhase) {
            case 'inhale': return 1.5;
            case 'exhale': return 0.8;
            default: return breathPhase === 'hold' && isBreathing ? 1.5 : 1.2;
        }
    };

    const exercises = [
        { name: "4-7-8 Technique", description: "Inhale 4s, Hold 7s, Exhale 8s", icon: "🌊" },
        { name: "Box Breathing", description: "Equal parts breathing cycle", icon: "📦" },
        { name: "Belly Breathing", description: "Deep diaphragmatic breathing", icon: "🫁" },
        { name: "Alternate Nostril", description: "Balance your energy", icon: "🧘" },
    ];

    const advice478: string[] = [
        "Sit or lie comfortably with your back straight; relax your shoulders.",
        "Place the tip of your tongue on the ridge just behind your upper front teeth (keep it there the whole time).",
        "Inhale quietly through your nose for 4 seconds, hold gently for 7 seconds, and exhale softly through your mouth for 8 seconds (no forcing).",
        "Start with 4 cycles; if you feel light‑headed or dizzy, stop and breathe normally.",
        "Practice when calm (not while driving or operating machinery).",
        "If you have breathing, heart, or pregnancy-related concerns, check with a healthcare professional first."
    ];

    const adviceBox: string[] = [
        "Inhale for 4 seconds, hold for 4, exhale for 4, hold for 4 — all equal counts.",
        "Keep shoulders relaxed and breathe into your belly (not your chest).",
        "Use gentle, quiet breaths — avoid straining or holding too tightly.",
        "Start with 1–3 minutes and increase gradually as comfortable.",
        "Great before presentations, exams, or to reset during stress.",
        "Stop if you feel dizzy; if you have breathing or heart concerns, consult a professional."
    ];

    const adviceBelly: string[] = [
        "Sit or lie comfortably; place one hand on your belly and one on your chest.",
        "Inhale through your nose so your belly rises; keep your chest relatively still.",
        "Exhale slowly through pursed lips so your belly falls — no forcing.",
        "Aim for smooth 4–6 second inhales and 4–6 second exhales.",
        "Practice 5–10 minutes, 1–2 times daily; stop if light‑headed.",
        "If you have respiratory, heart, or pregnancy-related concerns, check with a healthcare professional."
    ];

    const adviceAlternate: string[] = [
        "Sit upright and relaxed. Rest your left hand on your lap (chin mudra optional).",
        "Use your right hand: thumb to close the right nostril; ring finger to close the left nostril.",
        "Start by exhaling fully. Close the right nostril, inhale softly through the left.",
        "Close both briefly, then open the right nostril and exhale. Inhale through the right, close, exhale through the left (that’s one cycle).",
        "Keep the breath smooth and gentle. Avoid forcing or holding excessively.",
        "Practice 2–5 minutes. Stop if you feel dizzy, congested, or unwell.",
        "Avoid when you have severe nasal congestion, infection, or if advised by a clinician to limit breath-holding."
    ];

    return (
        <div className="min-h-screen relative overflow-hidden bg-[#fafafa] flex flex-col p-4 sm:p-8 perspective-1000">
            {/* Animated Background Gradients */}
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-300/40 mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '8s' }}></div>
            <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-cyan-300/40 mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '10s' }}></div>
            <div className="absolute bottom-[-20%] left-[20%] w-[50vw] h-[50vw] rounded-full bg-teal-300/40 mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '12s' }}></div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="max-w-6xl w-full mx-auto relative z-10"
            >
                <Link to="/">
                    <motion.button
                        className="mb-8 px-6 py-2.5 bg-white/60 backdrop-blur-md rounded-full shadow-sm border border-white/80 text-blue-700 font-bold tracking-wide flex items-center gap-2 hover:bg-white/80 transition-colors"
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
                    <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-teal-600 mb-6 drop-shadow-sm pb-2">
                        Breathing Exercises
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-700 font-medium">
                        Calm your mind with mindful breathing
                    </p>
                </motion.div>

                <div className="flex flex-col items-center mb-12">
                    <motion.div
                        className="relative mb-8"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.8, type: "spring" }}
                    >
                        <motion.div
                            className="w-72 h-72 bg-gradient-to-br from-blue-400 via-cyan-400 to-teal-400 rounded-full flex items-center justify-center cursor-pointer shadow-2xl"
                            animate={{
                                scale: isBreathing ? getBreathScale() : 1,
                                rotate: isBreathing ? 360 : 0,
                            }}
                            transition={{
                                scale: { duration: breathPhase === 'inhale' || breathPhase === 'exhale' ? 4 : 2, ease: "easeInOut" },
                                rotate: { duration: 16, repeat: Infinity, ease: "linear" }
                            }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setIsBreathing(!isBreathing)}
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <motion.div
                                className="text-white text-center"
                                animate={{ opacity: [0.7, 1, 0.7] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <div className="text-2xl font-bold mb-2">
                                    {isBreathing ? breathPhase.toUpperCase() : 'START'}
                                </div>
                                <div className="text-6xl">🌬️</div>
                            </motion.div>
                        </motion.div>

                        {isBreathing && (
                            <>
                                {[...Array(3)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="absolute inset-0 rounded-full border-4 border-blue-300"
                                        initial={{ scale: 1, opacity: 0.6 }}
                                        animate={{ scale: 2, opacity: 0 }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            delay: i * 1,
                                        }}
                                    />
                                ))}
                            </>
                        )}
                    </motion.div>

                    <motion.p
                        className="text-lg text-gray-700 max-w-md text-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        {isBreathing
                            ? "Follow the circle's rhythm with your breath"
                            : "Click the circle to begin your breathing exercise"
                        }
                    </motion.p>
                </div>

                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    {/* Time UI Controls */}
                    <div className="flex flex-col items-center mb-10">
                        <motion.button
                            className="px-6 py-3 rounded-full bg-blue-600 text-white shadow-md"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleShowTime}
                        >
                            Show Time
                        </motion.button>
                        {showTimeUI && (
                            <div className="mt-4 flex flex-col items-center gap-3">
                                <div className="text-xl font-semibold text-gray-800">{formatStopwatch(stopwatchSeconds)}</div>
                                {!isPausedTime ? (
                                    <motion.button
                                        className="px-5 py-2 rounded-full bg-gray-100 text-gray-800 shadow"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handlePast}
                                    >
                                        Past
                                    </motion.button>
                                ) : (
                                    <motion.button
                                        className="px-5 py-2 rounded-full bg-green-600 text-white shadow"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleContinue}
                                    >
                                        Continue
                                    </motion.button>
                                )}
                            </div>
                        )}
                    </div>

                    <h2 className="text-3xl font-extrabold text-gray-800 mb-8 text-center tracking-tight">
                        Breathing Techniques
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {exercises.map((exercise, index) => (
                            <motion.div
                                key={exercise.name}
                                className="bg-white/60 backdrop-blur-xl border border-white/80 rounded-[2rem] shadow-xl p-8 cursor-pointer relative overflow-hidden group flex flex-col justify-between h-full"
                                initial={{ opacity: 0, y: 30, rotateX: -15 }}
                                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{
                                    y: -10,
                                    rotateY: 5,
                                    scale: 1.05,
                                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
                                }}
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                <motion.div
                                    className="text-5xl mb-4 text-center"
                                    whileHover={{ scale: 1.3, rotate: 360 }}
                                    transition={{ duration: 0.6 }}
                                >
                                    {exercise.icon}
                                </motion.div>
                                <h3 className="font-bold text-lg text-gray-800 mb-2 text-center">
                                    {exercise.name}
                                </h3>
                                <p className="text-gray-600 text-sm text-center">
                                    {exercise.description}
                                </p>
                                {exercise.name === '4-7-8 Technique' && (
                                    <div className="flex justify-center mt-4">
                                        <motion.button
                                            className="px-5 py-2 rounded-full bg-blue-600 text-white shadow-md"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setAdvice({
                                                    title: '4-7-8 Technique: Tips',
                                                    icon: '🌊',
                                                    tips: advice478
                                                });
                                            }}
                                        >
                                            Important advice
                                        </motion.button>
                                    </div>
                                )}
                                {exercise.name === 'Box Breathing' && (
                                    <div className="flex justify-center mt-4">
                                        <motion.button
                                            className="px-5 py-2 rounded-full bg-blue-600 text-white shadow-md"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setAdvice({
                                                    title: 'Box Breathing: Tips',
                                                    icon: '📦',
                                                    tips: adviceBox
                                                });
                                            }}
                                        >
                                            Important advice
                                        </motion.button>
                                    </div>
                                )}
                                {exercise.name === 'Belly Breathing' && (
                                    <div className="flex justify-center mt-4">
                                        <motion.button
                                            className="px-5 py-2 rounded-full bg-blue-600 text-white shadow-md"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setAdvice({
                                                    title: 'Belly Breathing: Tips',
                                                    icon: '🫁',
                                                    tips: adviceBelly
                                                });
                                            }}
                                        >
                                            Important advice
                                        </motion.button>
                                    </div>
                                )}
                                {exercise.name === 'Alternate Nostril' && (
                                    <div className="flex justify-center mt-4">
                                        <motion.button
                                            className="px-5 py-2 rounded-full bg-blue-600 text-white shadow-md"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setAdvice({
                                                    title: 'Alternate Nostril: Tips',
                                                    icon: '🧘',
                                                    tips: adviceAlternate
                                                });
                                            }}
                                        >
                                            Important advice
                                        </motion.button>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
                <AnimatePresence>
                    {advice && (
                        <motion.div
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setAdvice(null)}
                        >
                            <motion.div
                                className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6"
                                initial={{ scale: 0.9, rotateX: -10, opacity: 0 }}
                                animate={{ scale: 1, rotateX: 0, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="text-3xl">{advice.icon}</div>
                                    <h3 className="text-2xl font-bold text-gray-800">{advice.title}</h3>
                                </div>
                                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                                    {advice.tips.map((tip, i) => (
                                        <li key={i}>{tip}</li>
                                    ))}
                                </ul>
                                <div className="mt-6 flex justify-end gap-3">
                                    <motion.button
                                        className="px-4 py-2 rounded-full bg-gray-100 text-gray-700"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setAdvice(null)}
                                    >
                                        Close
                                    </motion.button>
                                    <motion.button
                                        className="px-4 py-2 rounded-full bg-blue-600 text-white"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setAdvice(null)}
                                    >
                                        Got it
                                    </motion.button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};

export default Breathing;
