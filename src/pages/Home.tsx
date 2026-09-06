import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 50, scale: 0.9 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { type: "spring", stiffness: 100, damping: 15 },
        },
        hover: {
            y: -15,
            scale: 1.05,
            rotateY: 5,
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
            transition: { type: "spring", stiffness: 300, damping: 20 },
        },
    };

    const titleVariants = {
        hidden: { opacity: 0, y: -30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: "spring", stiffness: 80, damping: 20 },
        },
    };

    const cards = [
        {
            title: "Meditation",
            description: "Find peace through guided meditation",
            link: "/meditation",
            colorText: "text-purple-600",
            glow: "group-hover:shadow-purple-500/30",
            icon: "🧘‍♀️",
        },
        {
            title: "Breathing",
            description: "Practice mindful breathing exercises",
            link: "/breathing",
            colorText: "text-blue-600",
            glow: "group-hover:shadow-blue-500/30",
            icon: "🌬️",
        },
        {
            title: "Journal",
            description: "Reflect and track your journey",
            link: "/journal",
            colorText: "text-emerald-600",
            glow: "group-hover:shadow-emerald-500/30",
            icon: "📝",
        },
    ];

    return (
        <div className="min-h-screen relative overflow-hidden bg-[#fafafa] flex items-center justify-center p-4 sm:p-8 perspective-1000">
            {/* Animated Background Gradients */}
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-300/40 mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '8s' }}></div>
            <div className="absolute top-[20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-blue-300/40 mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '10s' }}></div>
            <div className="absolute bottom-[-20%] left-[20%] w-[50vw] h-[50vw] rounded-full bg-emerald-300/40 mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" style={{ animationDuration: '12s' }}></div>

            <motion.div
                className="max-w-6xl w-full relative z-10"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <motion.div
                    className="text-center mb-16"
                    variants={titleVariants}
                >
                    <motion.div
                        className="inline-block mb-4 px-5 py-2 rounded-full bg-white/60 backdrop-blur-md border border-white/80 shadow-sm"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, type: "spring" }}
                    >
                        <span className="text-sm font-bold tracking-widest text-gray-700 uppercase">
                            Welcome to your sanctuary
                        </span>
                    </motion.div>
                    <motion.h1
                        className="text-6xl md:text-8xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-blue-600 to-emerald-600 mb-6 drop-shadow-sm pb-2"
                        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        style={{ backgroundSize: '200% auto' }}
                    >
                        MindfulSpace
                    </motion.h1>
                    <motion.p
                        className="text-2xl md:text-3xl text-gray-700 font-medium max-w-2xl mx-auto"
                        variants={titleVariants}
                    >
                        Your personal retreat for mental clarity and inner peace
                    </motion.p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"
                    variants={containerVariants}
                >
                    {cards.map((card, index) => (
                        <motion.div
                            key={card.title}
                            variants={cardVariants}
                            whileHover="hover"
                            className="group"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <Link to={card.link} className="block h-full outline-none">
                                <div className={`h-full bg-white/60 backdrop-blur-2xl border border-white rounded-[2rem] p-8 relative overflow-hidden transition-all duration-300 shadow-xl ${card.glow}`}>
                                    <div className="absolute top-0 right-0 p-8 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-500">
                                        <span className="text-9xl">{card.icon}</span>
                                    </div>
                                    
                                    <motion.div
                                        className="text-6xl mb-8 relative z-10 drop-shadow-lg"
                                        animate={{ y: [0, -8, 0] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
                                    >
                                        {card.icon}
                                    </motion.div>
                                    
                                    <h3 className={`font-extrabold text-3xl mb-4 ${card.colorText} relative z-10 tracking-tight`}>
                                        {card.title}
                                    </h3>
                                    
                                    <p className="text-gray-700 text-lg leading-relaxed relative z-10 mb-10 font-medium">
                                        {card.description}
                                    </p>
                                    
                                    <div className="mt-auto relative z-10 flex items-center text-gray-800 font-bold group-hover:pl-2 transition-all duration-300">
                                        <span className="text-lg">Start Now</span>
                                        <svg className="w-6 h-6 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </div>
    );
};

export default Home;
