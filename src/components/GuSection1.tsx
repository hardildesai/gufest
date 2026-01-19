import { useRef } from 'react';
import { useScroll, useTransform, motion, MotionValue } from 'framer-motion';

export default function GuSection1() {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ['start 0.9', 'start 0.25'],
    });

    const content = [
        { text: "From the biggest ", color: "text-white" },
        { text: "celebrations", color: "text-[#46ffda]" },
        { text: " to the smallest ", color: "text-white" },
        { text: "achievements,", color: "text-[#ff9bf2]" },
        { text: " every ", color: "text-white" },
        { text: "moment", color: "text-[#ffe600]" },
        { text: " happening around you is part of our evolving campus story. Here, events aren’t just scheduled—they’re crafted to inspire, empower, and connect. Dive into a world where something exciting is always in motion.", color: "text-white" },
    ];

    // Flatten into words to handle wrapping correctly
    // Actually, we can just split the whole string into characters if we handle spaces carefully.
    // But to keep colors, we iterate segments.

    let charIndex = 0;
    // Calculate distinct character count for mapping:
    const totalChars = content.reduce((acc, segment) => acc + segment.text.length, 0);

    return (
        <div className="bg-black relative w-full flex items-center justify-center py-12 md:py-20 px-4 sm:px-6 md:px-[60px]">
            <div
                ref={container}
                className="w-full mx-auto text-justify font-gothic text-[24px] sm:text-[32px] md:text-[50px] lg:text-[70px] leading-[0.9] tracking-[1.4px] uppercase flex flex-wrap"
            >
                {content.map((segment, i) => {
                    const chars = segment.text.split("");
                    return chars.map((char, cIndex) => {
                        const currentGlobalIndex = charIndex++;
                        const start = currentGlobalIndex / totalChars;
                        const end = start + (1 / totalChars);

                        return (
                            <Char
                                key={`${i}-${cIndex}`}
                                range={[start, end]}
                                progress={scrollYProgress}
                                color={segment.color}
                            >
                                {char}
                            </Char>
                        );
                    });
                })}
            </div>
        </div>
    );
}

const Char = ({ children, range, progress, color }: { children: string, range: [number, number], progress: MotionValue<number>, color: string }) => {
    const opacity = useTransform(progress, range, [0.1, 1]);

    return (
        <span className="relative">
            <span className="opacity-10 absolute inset-0 pointer-events-none">{children}</span>
            <motion.span style={{ opacity }} className={color}>
                {children === " " ? "\u00A0" : children}
            </motion.span>
        </span>
    );
}
