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
                  Exact Figma layout: 
                  font-family: 'ROTHEFIGHT'
                  left: 32px, top: 360px
                  font-size: 128px, line-height: 1.75
                  transformed -translate-y-1/2 to align properly 
                */}
                <div
                    className="absolute w-[723px]"
                    style={{ left: '32px', top: '360px', transform: 'translateY(-50%)' }}
                >
                    <h1
                        className="text-white uppercase"
                        style={{
                            fontFamily: "'ROTHEFIGHT', sans-serif",
                            fontSize: '128px',
                            lineHeight: '1.75',
                        }}
                    >
                        EVOLUTION TO<br />COMPETENCE
                    </h1>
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
