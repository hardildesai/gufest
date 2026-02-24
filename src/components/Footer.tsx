"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../utils/animations';

export default function Footer() {
    return (
        <footer className="w-full bg-black text-white relative overflow-hidden pt-12 md:pt-24">
            {/* Full width container with responsive padding */}
            <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
                <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-0 mb-16 md:mb-32 w-full">

                    {/* Left Side - Contact & Logo Badge */}
                    <ScrollReveal direction="left" className="flex flex-col gap-8 md:gap-16">
                        <div className="flex flex-col gap-1">
                            <motion.h3
                                className="font-gothic text-[16px] md:text-[20px] text-[#46FFDA] tracking-wide uppercase leading-none"
                                whileHover={{ x: 5 }}
                                transition={{ duration: 0.2 }}
                            >
                                GET IN TOUCH WITH US
                            </motion.h3>
                            <motion.a
                                href="mailto:tech@gandhinagaruni.ac.in"
                                className="font-gothic text-[24px] sm:text-[32px] md:text-[45px] leading-none hover:text-[#46FFDA] transition-colors block -mt-1 break-all sm:break-normal"
                                whileHover={{ x: 10, color: '#46FFDA' }}
                                transition={{ duration: 0.3 }}
                            >
                                tech@gandhinagaruni.ac.in
                            </motion.a>
                        </div>

                        {/* Large GU FEST Block Logo Container - 193x119px */}
                        <motion.div
                            className="w-[193px] h-[119px] flex-none order-1 flex-grow-0"
                            style={{
                                background: 'url(/assets/gu-fest-block-logo.png) no-repeat center',
                                backgroundSize: 'contain'
                            }}
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.3 }}
                        />
                    </ScrollReveal>

                    {/* Right Side - Links Columns */}
                    <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 lg:gap-32 text-left sm:text-right w-full lg:w-auto">
                        {/* Quick Links */}
                        <ScrollReveal direction="up" delay={0.1} className="flex flex-col items-start sm:items-end">
                            <h3 className="font-gothic text-[16px] md:text-[20px] text-[#A1A1A1] mb-4 md:mb-8 uppercase leading-none">
                                QUICK LINKS
                            </h3>
                            <StaggerContainer fast className="flex flex-col gap-1 items-start sm:items-end">
                                {["WHAT'S ON", "NEWSROOM", "CHRONICLES", "GOVERNANCE", "ARCHIVES"].map((item) => {
                                    let path = `/#${item.toLowerCase().replace("'", "").replace(" ", "-")}`;
                                    if (item === "WHAT'S ON") path = '/whats-on';
                                    if (item === "NEWSROOM") path = '/newsroom';
                                    if (item === "CHRONICLES") path = '/chronicles';
                                    if (item === "GOVERNANCE") path = '/governance';
                                    if (item === "ARCHIVES") path = '/archives';

                                    return (
                                        <StaggerItem key={item}>
                                            <motion.div
                                                whileHover={{ x: -10, color: '#46FFDA' }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                <Link
                                                    href={path}
                                                    className="font-gothic text-[28px] sm:text-[36px] md:text-[44px] leading-[0.9] hover:text-[#46FFDA] transition-colors block"
                                                >
                                                    {item}
                                                </Link>
                                            </motion.div>
                                        </StaggerItem>
                                    );
                                })}
                            </StaggerContainer>
                        </ScrollReveal>

                        {/* Connect */}
                        <ScrollReveal direction="up" delay={0.2} className="flex flex-col items-start sm:items-end">
                            <h3 className="font-gothic text-[16px] md:text-[20px] text-[#A1A1A1] mb-4 md:mb-8 uppercase leading-none">
                                CONNECT
                            </h3>
                            <StaggerContainer fast className="flex flex-col gap-1 items-start sm:items-end">
                                {["INSTAGRAM", "FACEBOOK", "LINKEDIN", "WEBSITE", "X"].map((item) => (
                                    <StaggerItem key={item}>
                                        <motion.a
                                            href="#"
                                            className="font-gothic text-[28px] sm:text-[36px] md:text-[44px] leading-[0.9] hover:text-[#c772ff] transition-colors block"
                                            whileHover={{ x: -10, color: '#c772ff' }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            {item}
                                        </motion.a>
                                    </StaggerItem>
                                ))}
                            </StaggerContainer>
                        </ScrollReveal>
                    </div>
                </div>

                {/* Divider Line - Animated */}
                <motion.div
                    className="w-full h-[1px] bg-[#333] mb-4 md:mb-8"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    style={{ originX: 0 }}
                />

                {/* Credits - Responsive alignment */}
                <ScrollReveal className="flex justify-center lg:justify-end mb-8 md:mb-16">
                    <p className="font-instrument text-[10px] sm:text-[11px] md:text-[13px] text-white/60 tracking-wide uppercase text-center lg:text-right">
                        DESIGN & DEVELOPED BY WEB DEV TEAM | TECH COMMUNITY | GANDHINAGAR UNIVERSITY
                    </p>
                </ScrollReveal>
            </div>

            {/* Bottom Image Section - Full Width Edge to Edge */}
            <motion.div
                className="relative w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[500px] mt-0"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
            >
                {/* Gradient overlay to fade into black at top */}
                <div className="absolute top-0 left-0 w-full h-[100px] md:h-[150px] bg-gradient-to-b from-black to-transparent z-10" />

                {/* Building Image */}
                <div className="w-full h-full bg-[#111] relative">
                    <img
                        src="/assets/gu-building.png"
                        alt="Gandhinagar Institute of Technology"
                        className="w-full h-full object-cover opacity-70"
                        style={{ objectPosition: 'center 40%' }}
                    />

                    {/* Bottom Left Logo Overlay */}
                    <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-10 md:left-10 z-20">
                        <img src="/assets/gu-fest-small-logo.png" alt="GU FEST" className="h-8 sm:h-10 md:h-14" />
                    </div>
                </div>
            </motion.div>
        </footer >
    );
}
