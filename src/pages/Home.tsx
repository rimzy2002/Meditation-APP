import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const cardVariants = {
        hidden: {
            opacity: 0,
            y: 50,
            rotateX: -15,
        },
        visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            transition: {
                duration: 0.6,
            },
        },
        hover: {
            y: -10,
            rotateY: 5,
            scale: 1.05,
            transition: {
                duration: 0.3,
            },
        },
    };

    const titleVariants = {
        hidden: {
            opacity: 0,
            y: -50,
            scale: 0.8,
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.8,
            },
        },
    };

    const cards = [
        {
            title: "Meditation",
            description: "Find peace through guided meditation",
            link: "/meditation",
            gradient: "from-purple-400 via-purple-500 to-purple-600",
            icon: "🧘‍♀️",
        },
        {
            title: "Breathing",
            description: "Practice mindful breathing exercises",
            link: "/breathing",
            gradient: "from-blue-400 via-blue-500 to-blue-600",
            icon: "🌬️",
        },
        {
            title: "Journal",
            description: "Reflect and track your journey",
            link: "/journal",
            gradient: "from-green-400 via-green-500 to-green-600",
            icon: "📝",
        },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-green-50 flex items-center justify-center p-4 perspective-1000">
            <motion.div
                className="max-w-6xl w-full"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <motion.div
                    className="text-center mb-12"
                    variants={titleVariants}
                >
                    <motion.h1
                        className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 mb-4"
                        animate={{
                            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        style={{ backgroundSize: '200% 200%' }}
                    >
                        MindfulSpace
                    </motion.h1>
                    <motion.p
                        className="text-2xl text-gray-700"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                    >
                        Your path to mindfulness and inner peace
                    </motion.p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    variants={containerVariants}
                >
                    {cards.map((card, index) => (
                        <motion.div
                            key={card.title}
                            variants={cardVariants}
                            whileHover="hover"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <Link to={card.link} className="block h-full">
                                <div className={`h-full bg-gradient-to-br ${card.gradient} rounded-2xl shadow-2xl p-8 text-white relative overflow-hidden`}>
                                    <motion.div
                                        className="absolute inset-0 bg-white opacity-0"
                                        whileHover={{ opacity: 0.1 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                    <motion.div
                                        className="text-6xl mb-4"
                                        animate={{
                                            rotateY: [0, 360],
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                            ease: "linear",
                                            delay: index * 0.5,
                                        }}
                                        style={{ transformStyle: 'preserve-3d' }}
                                    >
                                        {card.icon}
                                    </motion.div>
                                    <h3 className="font-bold text-2xl mb-3">{card.title}</h3>
                                    <p className="text-white/90">{card.description}</p>
                                    <motion.div
                                        className="mt-6 inline-block px-6 py-2 bg-white/20 rounded-full backdrop-blur-sm"
                                        whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.3)' }}
                                    >
                                        Start Now →
                                    </motion.div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    className="text-center mt-12"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.8 }}
                >
                    <p className="text-gray-600 text-lg">
                        Begin your journey to a more peaceful mind today
                    </p>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default Home;
