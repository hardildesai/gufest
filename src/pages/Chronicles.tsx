import { motion, type Variants } from "framer-motion";

// FIX: Explicitly add the ': Variants' type annotation to these objects
const floatingOrb: Variants = {
    animate: {
        x: [0, 30, 0],
        y: [0, -30, 0],
        scale: [1, 1.1, 1],
        opacity: [0.3, 0.6, 0.3],
        transition: {
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
};

const pulseOpacity: Variants = {
    animate: {
        opacity: [0.6, 1, 0.6],
        transition: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
        }
    }
};

export default function Chronicles() {
    return (
        <div className="bg-black min-h-screen pt-[80px] md:pt-[103px] relative overflow-hidden flex items-center justify-center px-4">

            {/* --- BACKGROUND ORBS --- */}
            <motion.div
                className="absolute top-[10%] left-[10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-[#c772ff]/20 blur-[80px] md:blur-[120px] mix-blend-screen will-change-transform"
                variants={floatingOrb}
                animate="animate"
            />
            
            <motion.div
                className="absolute bottom-[20%] right-[10%] w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full bg-[#46ffda]/15 blur-[100px] md:blur-[140px] mix-blend-screen will-change-transform"
                variants={floatingOrb}
                animate="animate"
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />

            <motion.div
                className="absolute top-[40%] left-[60%] w-[200px] md:w-[300px] h-[200px] md:h-[300px] rounded-full bg-blue-500/10 blur-[60px] md:blur-[100px] mix-blend-screen will-change-transform"
                variants={floatingOrb}
                animate="animate"
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            />

            {/* --- MAIN CONTENT --- */}
            <div className="relative z-10 text-center px-4 sm:px-6 w-full max-w-5xl">

                {/* Title Section */}
                <motion.div
                    className="mb-8 md:mb-12 relative"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    {/* Decorative line */}
                    <motion.div
                        className="absolute -top-12 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent to-[#c772ff]/50 origin-top"
                        style={{ height: 40 }}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 1, delay: 0.5, ease: "circOut" }}
                    />

                    <h1 className="font-gothic text-[60px] sm:text-[90px] md:text-[130px] lg:text-[160px] leading-[0.85] uppercase tracking-tighter mix-blend-overlay opacity-80">
                        <span className="text-transparent" style={{ WebkitTextStroke: '2px #c772ff' }}>CHRON</span>
                        <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">ICLES</span>
                    </h1>

                    {/* Mirror reflection */}
                    <div 
                        className="font-gothic text-[60px] sm:text-[90px] md:text-[130px] lg:text-[160px] leading-[0.85] uppercase tracking-tighter absolute top-full left-0 right-0 origin-top scale-y-[-0.3] opacity-[0.08] text-white pointer-events-none select-none"
                        aria-hidden="true"
                    >
                        CHRONICLES
                    </div>
                </motion.div>

                {/* Coming Soon Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    className="inline-block relative group"
                >
                    {/* Hover Glow */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-[#c772ff] to-[#46ffda] opacity-20 group-hover:opacity-40 blur transition-opacity duration-500 will-change-[opacity]" />
                    
                    <div className="relative border border-[#c772ff]/30 bg-black/60 backdrop-blur-md px-10 sm:px-14 md:px-20 py-8 md:py-12 rounded-xl overflow-hidden">
                        
                        {/* Text Pulse */}
                        <motion.p
                            className="font-gothic text-[40px] sm:text-[60px] md:text-[80px] text-white tracking-wide z-10 relative drop-shadow-[0_0_10px_rgba(199,114,255,0.5)]"
                            variants={pulseOpacity}
                            animate="animate"
                        >
                            COMING SOON
                        </motion.p>

                        <div className="mt-4 flex items-center justify-center gap-4">
                            <div className="h-[1px] w-12 bg-white/20" />
                            <p className="font-spartan text-white/60 text-[12px] sm:text-[14px] uppercase tracking-[0.3em]">
                                Reviving Memories
                            </p>
                            <div className="h-[1px] w-12 bg-white/20" />
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>
    );
}