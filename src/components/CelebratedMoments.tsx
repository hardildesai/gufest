"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function CelebratedMoments() {
    const bentoImages = [
        { src: '/assets/events/guday-2.JPG', alt: 'GU Day' },
        { src: '/assets/events/holi-1.JPG', alt: 'Holi Celebration' },
        { src: '/assets/events/jazba-1.jpg', alt: 'Jazba Concert' },
        { src: '/assets/events/tech-1.png', alt: 'Tech Event' },
        { src: '/assets/events/promptnight.jpeg', alt: 'Prom Night' },
        { src: '/assets/events/independence.jpeg', alt: 'Independence Day' },
        { src: '/assets/events/jazba-5.jpg', alt: 'Jazba Performance' },
        { src: '/assets/events/holi-4.JPG', alt: 'Holi Colors' },
    ];

    return (
        <section className="py-12 md:py-20 px-4 sm:px-6 md:px-10 bg-black relative">
            {/* Header */}
            <motion.div
                className="mb-8 md:mb-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <div className="text-[#666] text-[10px] tracking-[4px] font-gothic uppercase mb-2">
                    GLIMPSE
                </div>
                <h2 className="font-gothic text-[48px] sm:text-[64px] md:text-[80px] text-white leading-[0.9] uppercase">
                    CELEBRATED <span className="text-[#d946ef]">MOMENTS</span>
                </h2>
            </motion.div>

            {/* Bento Grid */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-[200px] md:auto-rows-[150px] lg:auto-rows-[200px] gap-1 md:gap-2 h-auto"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                {/* Image 1 - Large left (spans 2 rows) */}
                <motion.div
                    className="col-span-1 row-span-2 relative overflow-hidden group"
                    whileHover={{ scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                >
                    <img
                        src={bentoImages[0].src}
                        alt={bentoImages[0].alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </motion.div>

                {/* Image 2 - Top middle */}
                <motion.div
                    className="col-span-1 row-span-1 relative overflow-hidden group"
                    whileHover={{ scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                >
                    <img
                        src={bentoImages[1].src}
                        alt={bentoImages[1].alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </motion.div>

                {/* Image 3 - Large right (spans 2 rows) */}
                <motion.div
                    className="col-span-1 row-span-2 relative overflow-hidden group"
                    whileHover={{ scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                >
                    <img
                        src={bentoImages[2].src}
                        alt={bentoImages[2].alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </motion.div>

                {/* Image 4 - Middle center */}
                <motion.div
                    className="col-span-1 row-span-1 relative overflow-hidden group"
                    whileHover={{ scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                >
                    <img
                        src={bentoImages[3].src}
                        alt={bentoImages[3].alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </motion.div>

                {/* Image 5 - Bottom left (spans 2 rows) */}
                <motion.div
                    className="col-span-1 row-span-2 relative overflow-hidden group"
                    whileHover={{ scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                >
                    <img
                        src={bentoImages[4].src}
                        alt={bentoImages[4].alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </motion.div>

                {/* Image 6 - Middle center row 3 */}
                <motion.div
                    className="col-span-1 row-span-1 relative overflow-hidden group"
                    whileHover={{ scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                >
                    <img
                        src={bentoImages[5].src}
                        alt={bentoImages[5].alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </motion.div>

                {/* Nostalgia Box - Enter Nostalgia */}
                <motion.div
                    className="col-span-1 row-span-1 relative overflow-hidden bg-[#e8f5c8] flex flex-col items-center justify-center group cursor-pointer"
                    whileHover={{ scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                >
                    <Link href="/chronicles" className="text-center">
                        <div className="text-[#666] text-[10px] md:text-[12px] tracking-[2px] uppercase mb-1">ENTER</div>
                        <div className="font-script text-[28px] sm:text-[36px] md:text-[48px] text-[#c9a850] italic">Nostalgia</div>
                    </Link>
                </motion.div>

                {/* Image 7 - Bottom center */}
                <motion.div
                    className="col-span-1 row-span-1 relative overflow-hidden group"
                    whileHover={{ scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                >
                    <img
                        src={bentoImages[6].src}
                        alt={bentoImages[6].alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </motion.div>

                {/* Image 8 - Bottom right */}
                <motion.div
                    className="col-span-1 row-span-1 relative overflow-hidden group hidden md:block"
                    whileHover={{ scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                >
                    <img
                        src={bentoImages[7].src}
                        alt={bentoImages[7].alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </motion.div>
            </motion.div>
        </section>
    );
}
