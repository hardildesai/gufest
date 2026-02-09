import { motion } from 'framer-motion';

const SMOOTH_EASE = [0.25, 0.1, 0.25, 1] as const;
const Marquee = ({ text, className }: { text: string; className?: string }) => (
    <div className={`overflow-hidden whitespace-nowrap flex gap-10 ${className}`}>
        <div className="animate-marquee flex gap-10 min-w-full items-center flex-shrink-0">
            {Array(4).fill(text).map((t, i) => (
                <span key={i} dangerouslySetInnerHTML={{ __html: t }} />
            ))}
        </div>
        <div className="animate-marquee flex gap-10 min-w-full items-center flex-shrink-0" aria-hidden="true">
            {Array(4).fill(text).map((t, i) => (
                <span key={`dup-${i}`} dangerouslySetInnerHTML={{ __html: t }} />
            ))}
        </div>
    </div>
);
export default function HeroMasked() {
    return (
        // Container must be white for the 'multiply' blend mode to calculate correctly against the base
        <div className="relative w-full h-screen bg-white overflow-hidden font-rothefight isolation-auto">
            
            {/* ===========================================================================
                LAYER 1: THE VIDEO (Base Layer)
                This is the content that shows "inside" the text.
            =========================================================================== */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                >
                    {/* Ensure this path is correct */}
                    <source src="/assets/hero-video.mp4" type="video/mp4" />
                </video>
                
                {/* Optional: Add a subtle blue overlay to the video itself to match the 'Evolution' vibe */}
                <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay" />
            </div>

            {/* ===========================================================================
                LAYER 2: THE MASK (The Magic)
                - Background: BLACK (Hides the video)
                - Text: Gradient White-to-Blue (Reveals & Tints the video)
                - Mode: MULTIPLY
            =========================================================================== */}
            <div 
                className="absolute inset-0 z-10 flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-32 bg-black/90 mix-blend-multiply"
            >
                <motion.div
                    className="w-full max-w-[1400px]"
                    initial={{ scale: 1.1, opacity: 0 }} 
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.5, ease: SMOOTH_EASE }}
                >
                    <h1 
                        className="font-rothefight uppercase w-full text-left leading-[1.7] tracking-tight"
                        style={{ fontSize: 'clamp(50px, 18vw, 190px)' }}
                    >
                        {/* TOP LINE: "EVOLUTION TO" 
                           Color: Pure White (Shows video clearly)
                        */}
                        <span className="block text-white">
                            EVOLUTION TO
                        </span>

                        {/* BOTTOM LINE: "COMPETENCE" 
                           Color: Gradient (White -> Dark Blue) 
                           Effect: Shows video but fades it into the dark blue/black background at the bottom
                        */}
                        <span className="block text-transparent bg-clip-text bg-white to-[#0a1a4a]">
                            COMPETENCE
                        </span>
                    </h1>
                </motion.div>               
            </div>
<motion.div 
                className="absolute bottom-0 left-0 w-full z-20 border-t border-white/10 bg-black/60 backdrop-blur-md py-4"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
            >
                <Marquee
                    // UPDATED TEXT: Added "BREAK LIMITS" (Red) and "CHASE GLORY" (Green)
                    text="<span class='text-[#d946ef] mx-4'>&gt;&gt;</span> EXPLORE THE HEAT <span class='text-[#38bdf8] mx-4'>&gt;&gt;</span> FEEL THE ENERGY <span class='text-[#eab308] mx-4'>&gt;&gt;</span> ATHLETISM PRO MAX <span class='text-[#ef4444] mx-4'>&gt;&gt;</span> BREAK LIMITS <span class='text-[#10b981] mx-4'>&gt;&gt;</span> CHASE GLORY"
                    className="font-gothic text-[16px] sm:text-[20px] md:text-[24px] text-white tracking-[0.1em] uppercase"
                />
            </motion.div>

            {/* ===========================================================================
                LAYER 3: THE UI (Top Layer)
            =========================================================================== */}
            
            {/* Footer Navigation - Moved up to bottom-20 to clear the Marquee */}
            <motion.div
                className="absolute bottom-24 sm:bottom-28 left-0 w-full px-6 sm:px-12 md:px-20 lg:px-32 z-30"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5, ease: SMOOTH_EASE }}
            >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12 md:gap-20 font-sans font-spartan text-xs sm:text-sm tracking-[0.2em] text-neutral-500 uppercase">
                    {['Enduring Glimpse', 'Experiencing Memories', 'New Ambiences'].map((text, index) => (
                        <div key={index} className="group cursor-pointer relative hover:text-white transition-colors duration-300">
                            <span className="relative z-10">{text}</span>
                            <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full" />
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Right Arrow */}
            <motion.div 
                className="absolute right-8 top-1/2 -translate-y-1/2 z-30 hidden md:flex items-center justify-center text-white/50 hover:text-white cursor-pointer transition-colors duration-300"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, ease: SMOOTH_EASE }}
            >
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="opacity-80">
                   <path d="M5 12H19M19 12L12 5M19 12L12 19" />
                </svg>
            </motion.div>

            {/* Animation Styles */}
<style>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-100%); }
                }
                .animate-marquee {
                    animation: marquee 60s linear infinite; /* Slowed down to 40s for readability */
                }
            `}</style>

        </div>
    );
}