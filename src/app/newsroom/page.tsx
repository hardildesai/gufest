"use client";

import { motion } from 'framer-motion';
import { StaggerContainer, StaggerItem, MagneticButton } from '../../utils/animations';

export default function Newsroom() {
    return (
        <div className="bg-black min-h-screen pt-[80px] md:pt-[103px] font-sans pb-12 md:pb-20 relative overflow-x-hidden">

            {/* Header Section */}
            <div className="container mx-auto px-4 sm:px-6 md:px-[26px] mb-8 md:mb-12 relative pt-2">

                {/* Separator with animation */}
                <motion.div
                    className="flex items-center gap-2 sm:gap-4 mb-2 w-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.div
                        className="h-[1px] w-[40px] sm:w-[67px] bg-[#3d3d3d]"
                        initial={{ width: 0 }}
                        animate={{ width: 67 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    />
                    <motion.div
                        className="text-[#999] text-[8px] sm:text-[10px] tracking-[3px] sm:tracking-[4.5px] font-gothic whitespace-nowrap leading-none uppercase"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        LATEST UPDATES
                    </motion.div>
                    <motion.div
                        className="h-[1px] flex-grow bg-[#3d3d3d]"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        style={{ originX: 0 }}
                    />
                </motion.div>

                {/* HEADER: NEWSROOM with glitch effect and animation */}
                <div className="relative w-fit h-[80px] sm:h-[120px] md:h-[200px] mt-4">
                    {/* Back layer */}
                    <motion.div
                        className="absolute top-[4px] sm:top-[6px] left-[-4px] sm:left-[-6px] font-gothic text-[50px] sm:text-[80px] md:text-[140px] lg:text-[180px] leading-[0.8] uppercase select-none z-0 flex gap-0.5 sm:gap-1 tracking-tighter"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        <span className="text-transparent" style={{ WebkitTextStroke: '1px #ffe760' }}>NEWSR</span>
                        <span className="text-white">OO</span>
                        <span className="text-transparent" style={{ WebkitTextStroke: '1px #ffe760' }}>M</span>
                    </motion.div>

                    {/* Front layer */}
                    <motion.div
                        className="relative top-0 left-0 font-gothic text-[50px] sm:text-[80px] md:text-[140px] lg:text-[180px] leading-[0.8] uppercase z-10 flex gap-0.5 sm:gap-1 tracking-tighter"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <span className="text-white">NEWSR</span>
                        <span className="text-[#ffe760]">OO</span>
                        <span className="text-white">M</span>
                    </motion.div>
                </div>
            </div>


            <div className="container mx-auto px-4 sm:px-6 md:px-[26px]">
                <StaggerContainer className="flex flex-col gap-6 md:gap-12">
                    {[1, 2, 3, 4].map((_, index) => (
                        <StaggerItem key={index}>
                            <motion.div
                                className="flex flex-col relative group bg-[#050505] p-4 sm:p-6 rounded-sm overflow-hidden"
                                whileHover={{
                                    backgroundColor: '#0a0a0a',
                                    boxShadow: '0 0 40px rgba(199, 114, 255, 0.1)'
                                }}
                                transition={{ duration: 0.3 }}
                            >
                                {/* Animated border gradient on hover */}
                                <motion.div
                                    className="absolute inset-0 border border-transparent rounded-sm pointer-events-none"
                                    whileHover={{
                                        borderColor: 'rgba(199, 114, 255, 0.3)'
                                    }}
                                    transition={{ duration: 0.3 }}
                                />

                                {/* Content Container */}
                                <div className="flex flex-col gap-4 md:gap-6 relative">

                                    {/* Title with hover animation */}
                                    <motion.div
                                        className="font-gothic text-[24px] sm:text-[32px] md:text-[42px] leading-[1] text-[#d28fff] uppercase tracking-wide"
                                        whileHover={{ x: 10, color: '#e5a8ff' }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        PROM NIGHT 2025
                                    </motion.div>

                                    {/* Description */}
                                    <motion.p
                                        className="text-white font-spartan text-[14px] sm:text-[16px] md:text-[20px] font-normal leading-relaxed text-justify max-w-[850px] opacity-90"
                                        initial={{ opacity: 0.9 }}
                                        whileHover={{ opacity: 1 }}
                                    >
                                        Celebrate with us on 24th December 2025 (Wednesday) at the Open Air Theatre, GU Campus. Enjoy dancing, refreshments, and a magical Winter Wonderland on Christmas Eve. Friends are welcome with mandatory pre-registration.
                                    </motion.p>

                                    {/* Meta Info */}
                                    <motion.div
                                        className="flex flex-col gap-1 mt-4 md:mt-8 text-white font-spartan text-[14px] sm:text-[16px] md:text-[20px] opacity-80"
                                        initial={{ opacity: 0.8 }}
                                        whileInView={{ opacity: 0.8 }}
                                        whileHover={{ opacity: 1 }}
                                    >
                                        <p>December 19, 2025</p>
                                        <p>01:32 pm</p>
                                    </motion.div>

                                    {/* Explore Now Button */}
                                    <div className="mt-4 md:mt-8 md:absolute md:right-0 md:bottom-0">
                                        <MagneticButton className="bg-[#c772ff] text-black font-gothic text-[20px] sm:text-[24px] md:text-[36px] px-4 sm:px-6 md:px-8 py-0 uppercase hover:bg-[#d28fff] transition-colors leading-none pb-1 pt-2 w-full md:w-auto">
                                            EXPLORE NOW
                                        </MagneticButton>
                                    </div>
                                </div>
                            </motion.div>
                        </StaggerItem>
                    ))}
                </StaggerContainer>
            </div>
        </div>
    );
}
