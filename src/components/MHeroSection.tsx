import { useRef } from 'react';
import { Users, ArrowRight, Lock } from 'lucide-react';
import { motion,type Variants } from "framer-motion";

interface HeroSectionProps {
  onSelectCategory: (category: 'gu-student' | 'external-student') => void;
}

const HeroSection2 = ({ onSelectCategory }: HeroSectionProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  
  // FIX: Explicitly type as Variants and use 'as const' for easing if strict mode is on
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    },
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden py-20 mt-16">
      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/impulso/clideo_editor_4b633465dae844ca94ba9b09c1d17b6e.mp4" type="video/mp4" />
      </video>

      {/* Overlays */}
      <div className="absolute inset-0 bg-black/75 z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black z-0" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="flex mb-6 justify-center">
          <img 
            src="/GuwhiteLogo.webp" 
            alt="Gandhinagar University Logo" 
            className="h-auto w-40 md:w-56 opacity-90 object-contain"
          />
        </motion.div>

        <motion.h1
          initial="hidden" animate="visible" variants={fadeInUp}
          className={`font-sports text-white text-5xl sm:text-6xl md:text-8xl uppercase tracking-[0.12em] drop-shadow-[4px_4px_0_#000000] mb-4`}
        >
          IMPULSO <span className="text-[#D2B057]">2026</span>
        </motion.h1>

        <motion.p 
          initial="hidden" animate="visible" variants={fadeInUp}
          className="text-gray-300 md:text-xl font-light mb-12 max-w-2xl mx-auto"
        >
          The grand Sports fest of Gandhinagar University. Select your category to join the arena.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full">
           {/* External Student Card */}
          <motion.button 
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectCategory('external-student')}
            className="group relative overflow-hidden bg-[#D2B057]/10 backdrop-blur-xl border-2 border-[#D2B057] p-8 rounded-2xl text-left shadow-[0_0_30px_rgba(210,176,87,0.2)] transition-all w-full"
          >
            <div className="absolute top-4 right-4 z-20">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D2B057] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D2B057]"></span>
              </span>
            </div>

            <div className="relative z-10">
              <div className="w-14 h-14 bg-[#D2B057] rounded-xl flex items-center justify-center mb-6 shadow-xl shadow-[#D2B057]/40 group-hover:scale-110 transition-transform">
                <Users className="text-black font-bold" size={28} />
              </div>
              <h3 className={`font-sports text-3xl font-bold text-white mb-2 uppercase tracking-wider`}>
                Other University
              </h3>
              <p className="text-white/80 text-sm font-medium leading-relaxed mb-6">
                Open registration for students nationwide. Join the biggest inter-university showdown!
              </p>
              <span className="inline-flex items-center bg-[#D2B057] text-black px-6 py-2 rounded-lg text-sm font-black uppercase tracking-widest group-hover:bg-white transition-colors">
                Register Now <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={18} />
              </span>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-[#D2B057]/20 via-transparent to-transparent opacity-100 transition-opacity" />
          </motion.button>

          {/* GU Student Card */}
          <motion.div 
            className={`relative overflow-hidden backdrop-blur-md border p-8 rounded-2xl text-left transition-all grayscale-[0.5] opacity-80 border-red-900/30 bg-red-950/5`}
          >
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-6 bg-red-500/20 border border-red-500/50">
                <Lock className="text-red-500" size={24} />
              </div>
              <h3 className={`font-sports text-2xl font-bold text-red-100/80 mb-2 uppercase tracking-wider`}>
                GU Student
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Internal registrations and trials are currently closed for this session.
              </p>
              <span className="inline-flex items-center text-red-500/70 text-xs font-bold uppercase tracking-widest bg-red-500/10 px-3 py-1 rounded-full border border-red-500/20">
                Portal Closed
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection2;