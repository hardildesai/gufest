"use client";

import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const logo = '/assets/logo.png';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { name: "What's On", path: '/whats-on' },
        { name: "Newsroom", path: '/newsroom' },
        { name: "Chronicles", path: '/chronicles' },
        { name: "Governance", path: '/governance' },
        { name: "Archives", path: '/archives' },
        { name: "Connect", path: '/#connect' },
    ];

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-4 md:px-[26px] py-3 md:py-[15px] border-b border-[#3d3d3d]/50 bg-transparent backdrop-blur-sm"
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
                <Link href="/" className="relative w-[60px] h-[37px] md:w-[81px] md:h-[50px]">
                    <motion.img
                        alt="GU FEST"
                        className="size-full object-cover object-center"
                        src={logo}
                        whileHover={{ scale: 1.05, rotate: 2 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-6 xl:gap-[44px]">
                    {navItems.map((item, index) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.5,
                                delay: 0.1 + (index * 0.05),
                                ease: [0.22, 1, 0.36, 1]
                            }}
                        >
                            <Link
                                href={item.path}
                                className="relative font-spartan font-light text-[16px] xl:text-[20px] text-white leading-none tracking-wide group"
                            >
                                <motion.span
                                    whileHover={{ y: -2 }}
                                    transition={{ duration: 0.2 }}
                                    className="inline-block"
                                >
                                    {item.name}
                                </motion.span>
                                <motion.span
                                    className="absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-[#46ffda] to-[#c772ff]"
                                    initial={{ width: 0 }}
                                    whileHover={{ width: '100%' }}
                                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                                />
                            </Link>
                        </motion.div>
                    ))}
                </nav>

                {/* Mobile Hamburger Button */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
                    aria-label="Toggle menu"
                >
                    <motion.span
                        className="w-6 h-0.5 bg-white block"
                        animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 8 : 0 }}
                        transition={{ duration: 0.3 }}
                    />
                    <motion.span
                        className="w-6 h-0.5 bg-white block"
                        animate={{ opacity: isMenuOpen ? 0 : 1 }}
                        transition={{ duration: 0.3 }}
                    />
                    <motion.span
                        className="w-6 h-0.5 bg-white block"
                        animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? -8 : 0 }}
                        transition={{ duration: 0.3 }}
                    />
                </button>
            </motion.div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        className="fixed inset-0 z-40 bg-black/95 backdrop-blur-md pt-[80px] lg:hidden"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <nav className="flex flex-col items-center justify-center h-full gap-8 -mt-20">
                            {navItems.map((item, index) => (
                                <motion.div
                                    key={item.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 20 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    <Link
                                        href={item.path}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="font-gothic text-[36px] text-white uppercase tracking-wide hover:text-[#46ffda] transition-colors"
                                    >
                                        {item.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
