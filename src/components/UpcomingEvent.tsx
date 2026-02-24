"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const baseballPlayer = '/assets/baseball_player.png';
const group9 = '/assets/group9.svg';
const chevronLeft = '/assets/chevron_left.png';

export default function UpcomingEvent() {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [timeLeft, setTimeLeft] = useState({
        days: 125,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    // Live countdown
    useEffect(() => {
        const targetDate = new Date('2025-12-25T00:00:00').getTime();

        const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                clearInterval(interval);
                return;
            }

            setTimeLeft({
                days: Math.floor(distance / (1000 * 60 * 60 * 24)),
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000)
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    // Hide when scrolled past hero section
    useEffect(() => {
        const handleScroll = () => {
            const heroHeight = 720; // Hero section height
            const scrollPosition = window.scrollY;

            // Hide if scrolled past hero section
            setIsVisible(scrollPosition < heroHeight - 100);
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Check initial position

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{
                x: isVisible ? 0 : 100,
                opacity: isVisible ? 1 : 0,
                width: isExpanded ? '531px' : '120px'
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-[105px] right-0 h-[546px] z-40 hidden lg:block"
        >
            {/* Toggle Button (Chevron) */}
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={`
                    absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full 
                    w-10 h-20 flex items-center justify-center 
                    cursor-pointer z-50
                    hover:scale-110 transition-transform
                `}
            >
                <img
                    src={chevronLeft}
                    alt="Toggle"
                    className={`w-6 h-6 object-contain transition-transform duration-500 ${isExpanded ? 'rotate-180' : 'rotate-0'}`}
                />
            </button>

            {/* Main Panel Content */}
            <div className="relative w-full h-full bg-black/60 backdrop-blur-md rounded-l-[15px] overflow-hidden text-white border-l border-white/10 flex items-center">

                {/* Countdown Strip - ALWAYS VISIBLE - Centered vertically */}
                <div
                    className={`flex flex-col items-center justify-center pt-8 pb-8 transition-all duration-500
                    ${isExpanded ? 'absolute left-[30px]' : 'w-full'}
                `}
                    style={{ fontFamily: "'ROTHEFIGHT', sans-serif" }}
                >
                    <div className="flex flex-col items-center group cursor-default">
                        <span className="text-[72px] leading-none text-white group-hover:text-[#46ffda] transition-colors block">
                            {String(timeLeft.days).padStart(2, '0')}
                        </span>
                        <span className="text-[12px] tracking-[0.2em] text-white/90 uppercase block mt-3">DAYS</span>
                    </div>
                    <div className="flex flex-col items-center group cursor-default mt-8">
                        <span className="text-[72px] leading-none text-white group-hover:text-[#46ffda] transition-colors block">
                            {String(timeLeft.hours).padStart(2, '0')}
                        </span>
                        <span className="text-[12px] tracking-[0.2em] text-white/90 uppercase block mt-3">HOURS</span>
                    </div>
                    <div className="flex flex-col items-center group cursor-default mt-8">
                        <span className="text-[72px] leading-none text-white group-hover:text-[#46ffda] transition-colors block">
                            {String(timeLeft.minutes).padStart(2, '0')}
                        </span>
                        <span className="text-[12px] tracking-[0.2em] text-white/90 uppercase block mt-3">MINUTES</span>
                    </div>
                    <div className="flex flex-col items-center group cursor-default mt-8">
                        <span className="text-[72px] leading-none text-white group-hover:text-[#46ffda] transition-colors block">
                            {String(timeLeft.seconds).padStart(2, '0')}
                        </span>
                        <span className="text-[12px] tracking-[0.2em] text-white/90 uppercase block mt-3">SECONDS</span>
                    </div>
                </div>

                {/* Full Content (Visible when expanded) */}
                <div className={`transition-opacity duration-500 ${isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    {/* Title */}
                    <div className="absolute top-[30px] right-[31px]">
                        <h2 className="font-gothic text-[14px] tracking-[4px] leading-tight text-white/60">UPCOMING EVENT</h2>
                    </div>

                    {/* Event Details */}
                    <div className="absolute top-[125px] left-[145px]">
                        <div className="font-gothic text-[16px] text-[#dda2ff] tracking-wide mb-2">ANNUAL SPORTS WEEK</div>
                        <div className="font-gothic text-[90px] text-[#c772ff] leading-[0.8]">IMPULSO</div>
                        <div className="mt-4">
                            <img src={group9} alt="decoration" className="w-[120px]" />
                        </div>
                        <div className="font-gothic text-[18px] mt-2 tracking-wide">GU 2026</div>
                    </div>

                    {/* Baseball Player Image */}
                    <div className="absolute right-[-30px] bottom-0 h-[400px] w-[280px]">
                        <img src={baseballPlayer} alt="Baseball Player" className="object-contain w-full h-full opacity-70" />
                    </div>
                </div>

            </div>
        </motion.div>
    );
}
