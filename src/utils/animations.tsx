"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';

// ============================================
// ANIMATION VARIANTS
// ============================================

// Fade in from bottom animation
export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
};

// Fade in from left
export const fadeInLeft: Variants = {
    hidden: { opacity: 0, x: -60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
};

// Fade in from right
export const fadeInRight: Variants = {
    hidden: { opacity: 0, x: 60 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
};

// Scale up animation
export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
};

// Blur in animation
export const blurIn: Variants = {
    hidden: { opacity: 0, filter: 'blur(10px)' },
    visible: {
        opacity: 1,
        filter: 'blur(0px)',
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
};

// Stagger children animation
export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

// Fast stagger for lists
export const fastStagger: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.05,
            delayChildren: 0.1
        }
    }
};

// Card hover animation
export const cardHover: Variants = {
    rest: { scale: 1, y: 0 },
    hover: {
        scale: 1.02,
        y: -8,
        transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
    }
};

// Glow effect
export const glowPulse: Variants = {
    rest: { boxShadow: '0 0 0px rgba(70, 255, 218, 0)' },
    hover: {
        boxShadow: '0 0 30px rgba(70, 255, 218, 0.3)',
        transition: { duration: 0.3 }
    }
};

// ============================================
// ANIMATION COMPONENTS
// ============================================

// Scroll reveal component
export function ScrollReveal({
    children,
    className = '',
    delay = 0,
    direction = 'up'
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
    direction?: 'up' | 'left' | 'right' | 'scale';
}) {
    const variants = {
        up: fadeInUp,
        left: fadeInLeft,
        right: fadeInRight,
        scale: scaleIn
    };

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={variants[direction]}
            transition={{ delay }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// Stagger container
export function StaggerContainer({
    children,
    className = '',
    fast = false
}: {
    children: ReactNode;
    className?: string;
    fast?: boolean;
}) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fast ? fastStagger : staggerContainer}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// Stagger item
export function StaggerItem({
    children,
    className = ''
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.div variants={fadeInUp} className={className}>
            {children}
        </motion.div>
    );
}

// Magnetic button effect
export function MagneticButton({
    children,
    className = '',
    onClick
}: {
    children: ReactNode;
    className?: string;
    onClick?: () => void;
}) {
    return (
        <motion.button
            className={className}
            onClick={onClick}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
            {children}
        </motion.button>
    );
}

// Animated card with hover effects
export function AnimatedCard({
    children,
    className = ''
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.div
            className={className}
            initial="rest"
            whileHover="hover"
            animate="rest"
            variants={cardHover}
        >
            {children}
        </motion.div>
    );
}

// Page transition wrapper
export function PageTransition({ children }: { children: ReactNode }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}

// Parallax wrapper
export function ParallaxWrapper({
    children,
    speed = 0.5,
    className = ''
}: {
    children: ReactNode;
    speed?: number;
    className?: string;
}) {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 1000], [0, 1000 * speed]);

    return (
        <motion.div style={{ y }} className={className}>
            {children}
        </motion.div>
    );
}

// Text reveal (character by character)
export function TextReveal({
    text,
    className = '',
    delay = 0
}: {
    text: string;
    className?: string;
    delay?: number;
}) {
    const characters = text.split('');

    return (
        <motion.span className={className}>
            {characters.map((char, index) => (
                <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 0.4,
                        delay: delay + index * 0.03,
                        ease: [0.22, 1, 0.36, 1]
                    }}
                    style={{ display: 'inline-block' }}
                >
                    {char === ' ' ? '\u00A0' : char}
                </motion.span>
            ))}
        </motion.span>
    );
}

// Scroll progress indicator
export function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#46ffda] via-[#c772ff] to-[#ffe760] z-[100] origin-left"
            style={{ scaleX }}
        />
    );
}

// Hover link with underline animation
export function AnimatedLink({
    children,
    href = '#',
    className = ''
}: {
    children: ReactNode;
    href?: string;
    className?: string;
}) {
    return (
        <motion.a
            href={href}
            className={`relative inline-block ${className}`}
            whileHover="hover"
            initial="rest"
        >
            {children}
            <motion.span
                className="absolute bottom-0 left-0 h-[2px] bg-[#46ffda]"
                variants={{
                    rest: { width: 0 },
                    hover: { width: '100%' }
                }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
        </motion.a>
    );
}

// Floating animation
export function FloatingElement({
    children,
    className = '',
    amplitude = 10,
    duration = 3
}: {
    children: ReactNode;
    className?: string;
    amplitude?: number;
    duration?: number;
}) {
    return (
        <motion.div
            className={className}
            animate={{
                y: [0, -amplitude, 0]
            }}
            transition={{
                duration,
                repeat: Infinity,
                ease: "easeInOut"
            }}
        >
            {children}
        </motion.div>
    );
}

// Gradient text animation
export function GradientText({
    children,
    className = ''
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.span
            className={`bg-gradient-to-r from-[#46ffda] via-[#c772ff] to-[#ffe760] bg-clip-text text-transparent bg-[length:200%_auto] ${className}`}
            animate={{
                backgroundPosition: ['0% center', '200% center']
            }}
            transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
            }}
        >
            {children}
        </motion.span>
    );
}

// Cursor follower (for custom cursor effects)
export function useCursorPosition() {
    const cursorX = useMotionValue(0);
    const cursorY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        window.addEventListener('mousemove', moveCursor);
        return () => window.removeEventListener('mousemove', moveCursor);
    }, [cursorX, cursorY]);

    return { x: cursorXSpring, y: cursorYSpring };
}

// Intro animation (for page load)
export function IntroAnimation({ children }: { children: ReactNode }) {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isLoaded ? 1 : 0 }}
            transition={{ duration: 0.5 }}
        >
            {children}
        </motion.div>
    );
}
