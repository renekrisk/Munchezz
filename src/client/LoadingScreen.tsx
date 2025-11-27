import React from 'react';
import { motion } from 'framer-motion';
import logoM from '../assets/logo-m.png';

export const LoadingScreen: React.FC = () => {
    return (
        <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-white"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{
                    scale: [0.8, 1.1, 1],
                    opacity: 1,
                }}
                transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut"
                }}
                className="flex flex-col items-center"
            >
                <img src={logoM} alt="Loading..." className="w-24 h-24 mb-4" />
                <motion.div
                    className="h-1 w-16 bg-gray-200 rounded-full overflow-hidden"
                >
                    <motion.div
                        className="h-full bg-primary"
                        initial={{ x: '-100%' }}
                        animate={{ x: '100%' }}
                        transition={{
                            repeat: Infinity,
                            duration: 1,
                            ease: "linear"
                        }}
                    />
                </motion.div>
            </motion.div>
        </motion.div>
    );
};
