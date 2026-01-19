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
                    className="w-full h-full object-cover opacity-50"
                >
                    <source src="/assets/hero-video.mp4" type="video/mp4" />
                </video>
            </motion.div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black pointer-events-none" />

            {/* Evolution Text - Exact CSS styling with vertical stretch */}
            <motion.div
                className="absolute left-[32px] top-[133px] w-[723px] h-[454px] flex items-center z-10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
                <h1
                    className="font-gothic text-[128px] font-normal uppercase text-white/40 mix-blend-screen"
                    style={{
                        lineHeight: '175%',
                        transform: 'scaleY(1.8)',
                        transformOrigin: 'top left',
                        textShadow: '0 0 30px rgba(255,255,255,0.5), 0 0 60px rgba(255,255,255,0.3), 0 0 100px rgba(255,255,255,0.2)'
                    }}
                >
                    EVOLUTION TO<br />COMPETENCE
                </h1>
            </motion.div>

            {/* Bottom Text Section - Responsive */}
            <motion.div
                className="absolute bottom-[20px] md:bottom-[30px] left-4 md:left-[40px] right-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 md:gap-[80px] lg:gap-[120px] font-spartan font-light text-[14px] md:text-[18px] text-white z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
                <motion.div
                    className="whitespace-nowrap"
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                >
                    Enduring Glimpse
                </motion.div>
                <motion.div
                    className="whitespace-nowrap"
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                >
                    Experiencing Memories
                </motion.div>
                <motion.div
                    className="whitespace-nowrap"
                    whileHover={{ y: -3, transition: { duration: 0.2 } }}
                >
                    New Ambiences
                </motion.div>
            </motion.div>
        </div>
    );
}
