import{ useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, type Variants } from "framer-motion"; // 1. Import Variants

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // 2. Explicitly type the animation object
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    },
  };

  const handleVideoLoaded = () => {
    const video = videoRef.current;
    if (!video) return;

    // Custom loop logic: Loops 5 seconds before the actual end
    const endTime = Math.max(0, video.duration - 5);
    
    video.ontimeupdate = () => {
      if (video.currentTime >= endTime) {
        video.currentTime = 0;
        video.play();
      }
    };
  };

  const scrollToEvents = () => {
    document
      .getElementById('events-section')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden">

      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        preload="auto"
        onLoadedMetadata={handleVideoLoaded}
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source
          src="/impulso/clideo_editor_4b633465dae844ca94ba9b09c1d17b6e.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlays */}
      <div className="absolute inset-0 bg-black/60 z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/90 z-0" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        
        {/* Logo Animation */}
        <motion.div 
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="flex mb-8 justify-center"
        >
          <img 
            src="/GuwhiteLogo.webp" 
            alt="Gandhinagar University Logo" 
            className="h-auto w-48 md:w-64 object-contain"
          />
        </motion.div>

        {/* Main Title */}
        <h1 className="font-sports text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase tracking-[0.12em] drop-shadow-[4px_4px_0_#000000] mb-4">
          <span className="block sm:inline">IMPULSO</span>{' '}
          <span className="block sm:inline text-[#D2B057]">
            2026
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-2xl text-gray-300 font-light mb-8 max-w-2xl mx-auto drop-shadow-md">
          Welcome to IMPULSO 2026, the grand Sports fest of Gandhinagar University!
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={scrollToEvents}
            className="px-8 py-4 bg-[#D2B057] hover:bg-[#c3a04e] text-black rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-[#D2B057]/30 flex items-center justify-center gap-2"
          >
            Explore Events <ChevronDown size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;