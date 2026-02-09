import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, StaggerItem, AnimatedCard } from '../utils/animations';

export default function Archives() {
    const articles = [
        {
            id: 1,
            date: "FEB 05, 2026",
            title: "Coming Soon...",
            description: ".",
            image: "/assets/archives-placeholder.jpg"
        },
        // {
        //     id: 2,
        //     date: "Dec 25, 2025",
        //     title: "DISTRESS OF A WORKING WOMAN'S LIFE",
        //     description: "In the dim glow of a late-night office, a woman sits hunched over her desk, her face etched with exhaustion. The weight of endless deadlines and unspoken expectations bears down on her shoulders. Around her, the quiet hum of computers and the faint rustle of papers are the only sounds breaking the silence. This is the reality for countless working women—balancing professional demands with personal sacrifices, often unseen and unacknowledged. The struggle is real, and the story is one that deserves to be told.",
        //     image: "/assets/archives-placeholder.jpg"
        // },
        // {
        //     id: 3,
        //     date: "Dec 25, 2025",
        //     title: "DISTRESS OF A WORKING WOMAN'S LIFE",
        //     description: "In the dim glow of a late-night office, a woman sits hunched over her desk, her face etched with exhaustion. The weight of endless deadlines and unspoken expectations bears down on her shoulders. Around her, the quiet hum of computers and the faint rustle of papers are the only sounds breaking the silence. This is the reality for countless working women—balancing professional demands with personal sacrifices, often unseen and unacknowledged. The struggle is real, and the story is one that deserves to be told.",
        //     image: "/assets/archives-placeholder.jpg"
        // }
    ];

    return (
        <div className="bg-black min-h-screen pt-[80px] md:pt-[103px] font-sans pb-12 md:pb-20 relative overflow-x-hidden">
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
                        className="text-[#666] text-[13px] sm:text-[16px] tracking-[0.2em] sm:tracking-[0.3em] font-gothic whitespace-nowrap leading-none uppercase"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                        ON THE REPORTS
                    </motion.div>
                    <motion.div
                        className="h-[1px] flex-grow bg-[#3d3d3d]"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        style={{ originX: 0 }}
                    />
                </motion.div>
            <div className="container mx-auto px-4 sm:px-6 md:px-[26px]">

                {/* Header Section with animation */}
                <ScrollReveal className="mb-6 md:mb-12">
                    {/* <motion.h1
                        className="font-gothic text-[48px] sm:text-[70px] md:text-[100px] leading-[0.8] uppercase tracking-tight"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <span className="text-[#ff9bf2]">ARC</span>
                        <span className="text-white">HIVES</span>
                    </motion.h1> */}

            {/* Header Section */}
            <div className="container mx-auto px-4 sm:px-6 md:px-[26px] mb-8 md:mb-12 relative pt-2">

                {/* Separator with animation */}


                {/* HEADER: NEWSROOM with glitch effect and animation */}
                <div className="relative w-fit h-[80px] sm:h-[120px] md:h-[200px] mt-4">
                    {/* Back layer */}
                    <motion.div
                        className="absolute top-[4px] sm:top-[6px] left-[-4px] sm:left-[-6px] font-gothic text-[50px] sm:text-[80px] md:text-[140px] lg:text-[180px] leading-[0.8] uppercase select-none z-0 flex gap-0.5 sm:gap-1 tracking-tighter"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                    >
                        <span className="text-transparent" style={{ WebkitTextStroke: '1px #FF9696' }}>ARC</span>
                        <span className="text-transparent" style={{ WebkitTextStroke: '1px #FF9696' }}>HIVES</span>
                    </motion.div>

                    {/* Front layer */}
                    <motion.div
                        className="relative top-0 left-0 font-gothic text-[50px] sm:text-[80px] md:text-[140px] lg:text-[180px] leading-[0.8] uppercase z-10 flex gap-0.5 sm:gap-1 tracking-tighter"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <span className="text-[#FF9696]">ARC</span>
                        <span className="relative text-white">HIVES</span>

                    </motion.div>
                </div>
            </div>
                </ScrollReveal>

                {/* Articles Stack with stagger */}
                <StaggerContainer className="flex flex-col gap-0">
                    {articles.map((article, index) => (
                        <StaggerItem key={article.id}>
                            <AnimatedCard className="relative bg-black overflow-hidden group mb-4 md:mb-8 cursor-pointer">
                                <motion.article
                                    whileHover={{ scale: 1.01 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {/* Article Image Container */}
                                    <div className="relative h-[250px] sm:h-[300px] md:h-[450px] overflow-hidden">
                                        {/* Dark gradient overlay with animated opacity */}
                                        <motion.div
                                            className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black z-10"
                                            whileHover={{ opacity: 0.7 }}
                                            transition={{ duration: 0.3 }}
                                        />

                                        {/* Image with zoom on hover */}
                                        <motion.div
                                            className="absolute inset-0 bg-[#1a2332]"
                                            style={{
                                                backgroundImage: `url(${article.image})`,
                                                backgroundSize: 'cover',
                                                backgroundPosition: 'center',
                                                opacity: 0.7
                                            }}
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                        />

                                        {/* Date Badge - Animated */}
                                        <motion.div
                                            className="absolute top-4 right-4 md:top-6 md:right-6 z-20"
                                            initial={{ opacity: 0, y: -20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.2 + index * 0.1 }}
                                        >
                                            <div className="bg-black/60 backdrop-blur-sm px-3 py-1.5 md:px-4 md:py-2">
                                                <span className="font-spartan text-white text-[10px] sm:text-[12px] md:text-[14px] tracking-wider">
                                                    {article.date}
                                                </span>
                                            </div>
                                        </motion.div>

                                        {/* Article Content - Bottom Overlay with slide up */}
                                        <motion.div
                                            className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-10 z-20"
                                            initial={{ opacity: 0, y: 30 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                                        >
                                            {/* Title with hover effect */}
                                            <motion.h2
                                                className="font-gothic text-[20px] sm:text-[28px] md:text-[40px] leading-[0.95] text-white uppercase mb-2 md:mb-3 tracking-wide"
                                                whileHover={{ x: 10 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                {article.title}
                                            </motion.h2>

                                            {/* Description - Hide on very small screens */}
                                            <p className="hidden sm:block font-spartan text-white/70 text-[11px] sm:text-[12px] md:text-[14px] leading-relaxed max-w-[700px] line-clamp-3 md:line-clamp-none">
                                                {article.description}
                                            </p>
                                        </motion.div>
                                    </div>
                                </motion.article>
                            </AnimatedCard>
                        </StaggerItem>
                    ))}
                </StaggerContainer>

            </div>
        </div>
    );
}
