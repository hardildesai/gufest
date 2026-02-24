"use client";

import { motion } from 'framer-motion';

export default function Governance() {
    return (
        <div className="bg-black min-h-screen pt-[80px] md:pt-[103px] relative overflow-hidden flex items-center justify-center px-4">

            {/* Enhanced Background Orbs - Warm Tones */}
            <motion.div
                className="absolute top-[15%] right-[15%] w-[350px] md:w-[550px] h-[350px] md:h-[550px] rounded-full bg-[#ffe760]/15 blur-[100px] md:blur-[150px] mix-blend-screen"
                animate={{
                    x: [0, -60, 0],
                    y: [0, 40, 0],
                    scale: [1, 1.2, 1],
                    opacity: [0.4, 0.7, 0.4]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-[10%] left-[10%] w-[400px] md:w-[650px] h-[400px] md:h-[650px] rounded-full bg-purple-500/15 blur-[120px] md:blur-[180px] mix-blend-screen"
                animate={{
                    x: [0, 80, 0],
                    y: [0, -50, 0],
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Main Content */}
            <div className="relative z-10 text-center px-4 sm:px-6 w-full max-w-5xl">

                {/* Title Section */}
                <motion.div
                    className="mb-8 md:mb-12 relative"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Decorative lines */}
                    <motion.div
                        className="absolute -top-12 left-1/2 -translate-x-1/2 h-[40px] w-[1px] bg-gradient-to-b from-transparent to-[#ffe760]/50"
                        initial={{ height: 0 }}
                        animate={{ height: 40 }}
                        transition={{ duration: 1, delay: 0.5 }}
                    />

                    <h1 className="font-gothic text-[60px] sm:text-[90px] md:text-[130px] lg:text-[160px] leading-[0.85] uppercase tracking-tighter mix-blend-overlay opacity-80">
                        <span className="text-[#ffe760] drop-shadow-[0_0_15px_rgba(255,231,96,0.3)]">GOVER</span>
                        <span className="text-transparent" style={{ WebkitTextStroke: '2px white' }}>NANCE</span>
                    </h1>

                    {/* Mirror reflection effect */}
                    <h1 className="font-gothic text-[60px] sm:text-[90px] md:text-[130px] lg:text-[160px] leading-[0.85] uppercase tracking-tighter absolute top-full left-0 right-0 origin-top scale-y-[-0.3] opacity-10 bg-gradient-to-b from-white to-transparent bg-clip-text text-transparent pointer-events-none">
                        GOVERNANCE
                    </h1>
                </motion.div>

                {/* Coming Soon Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="inline-block relative group"
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#ffe760] to-purple-500 opacity-20 group-hover:opacity-40 blur transition duration-500" />
                    <div className="relative border border-[#ffe760]/30 bg-black/60 backdrop-blur-md px-10 sm:px-14 md:px-20 py-8 md:py-12 rounded-xl overflow-hidden">

                        {/* Animated pulsing text */}
                        <motion.p
                            className="font-gothic text-[40px] sm:text-[60px] md:text-[80px] text-white tracking-wide z-10 relative"
                            animate={{
                                textShadow: [
                                    "0 0 10px rgba(255,231,96,0.2)",
                                    "0 0 20px rgba(255,231,96,0.6)",
                                    "0 0 10px rgba(255,231,96,0.2)"
                                ]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            COMING SOON
                        </motion.p>

                        <div className="mt-4 flex items-center justify-center gap-4">
                            <div className="h-[1px] w-12 bg-white/20" />
                            <p className="font-spartan text-white/60 text-[12px] sm:text-[14px] uppercase tracking-[0.3em]">
                                The Pillars of GU FEST
                            </p>
                            <div className="h-[1px] w-12 bg-white/20" />
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    );
}
