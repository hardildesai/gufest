"use client";

import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <div className="relative w-full h-screen bg-black text-white overflow-hidden">
            {/* Video Background */}
            <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            >
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src="/assets/hero-video.mp4" type="video/mp4" />
                </video>
            </motion.div>

            {/* Multiply Blend Layer for Text Mask */}
            <motion.div
                className="absolute inset-0 z-10 mix-blend-multiply pointer-events-none"
                style={{ backgroundColor: '#111111' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
                {/* 
                  Responsive layout: 
                  font-family: 'ROTHEFIGHT'
                  Scaling font sizes and positions 
                  transformed -translate-y-1/2 to align properly 
                */}
                <div
                    className="absolute w-full px-4 md:px-0 md:w-[723px] left-0 md:left-[32px] top-[40%] md:top-[360px]"
                    style={{ transform: 'translateY(-50%)' }}
                >
                    <div
                        className="text-white uppercase text-[15vw] sm:text-[80px] md:text-[96px] lg:text-[128px] leading-none md:leading-[1.75] whitespace-nowrap flex flex-col"
                        style={{
                            fontFamily: "'ROTHEFIGHT', sans-serif",
                        }}
                    >
                        <span>EVOLUTION TO</span>
                        {/* mt-12 is the key tweak for pushing COMPETENCE down */}
                        <span className="mt-20 md:mt-0">COMPETENCE</span>
                    </div>
                </div>
            </motion.div>

            {/* Bottom Text Section - Responsive */}
            <motion.div
                className="absolute bottom-[20px] md:bottom-[40px] left-4 md:left-[4vw] right-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 md:gap-[80px] lg:gap-[120px] font-spartan font-light text-[14px] md:text-[18px] text-white z-20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
                <motion.div
                    className="whitespace-nowrap cursor-pointer"
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                >
                    Enduring Glimpse
                </motion.div>
                <motion.div
                    className="whitespace-nowrap cursor-pointer"
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                >
                    Experiencing Memories
                </motion.div>
                <motion.div
                    className="whitespace-nowrap cursor-pointer"
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                >
                    New Ambiences
                </motion.div>
            </motion.div>
        </div>
    );
}
