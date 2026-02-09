import { motion } from "framer-motion";
import { Link } from 'react-router-dom';
const impulsoPoster = '/assets/impulso_2026.jpeg';
const techXtremePoster = '/assets/whatson-img-image4.png';

// Simple Marquee Component
const Marquee = ({ text, className }: { text: string; className?: string }) => (
    <div className={`overflow-hidden whitespace-nowrap flex gap-4 ${className}`}>
        <div className="animate-marquee flex gap-4 min-w-full">
            {Array(10).fill(text).map((t, i) => (
                <span key={i} dangerouslySetInnerHTML={{ __html: t }} />
            ))}
        </div>
        <div className="animate-marquee flex gap-4 min-w-full" aria-hidden="true">
            {Array(10).fill(text).map((t, i) => (
                <span key={`dup-${i}`} dangerouslySetInnerHTML={{ __html: t }} />
            ))}
        </div>
    </div>
);

export default function WhatsOn() {
    return (
        <div className="bg-black min-h-screen pt-[80px] md:pt-[103px] font-sans pb-12 md:pb-20 relative overflow-x-hidden">
            {/* <div className="w-full h-[1px] bg-[#3d3d3d] mt-4 md:mt-6 relative">
  <div className="absolute top-1/2 left-10 -translate-y-1/2 bg-black px-2 text-[13px] sm:text-[16px] tracking-[0.2em] sm:tracking-[0.3em] font-gothic text-[#666]">
    ON THE SCHEDULE
  </div>
</div> */}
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
                        ON THE SCHEDULE
                    </motion.div>
                    <motion.div
                        className="h-[1px] flex-grow bg-[#3d3d3d]"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        style={{ originX: 0 }}
                    />
                </motion.div>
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
                        <span className="text-transparent" style={{ WebkitTextStroke: '1px #C772FF' }}>WHAT'S</span>
                        <span className="relative left-[12px] z-10 text-white">ON</span>
                    </motion.div>

                    {/* Front layer */}
                    <motion.div
                        className="relative top-0 left-0 font-gothic text-[50px] sm:text-[80px] md:text-[140px] lg:text-[180px] leading-[0.8] uppercase z-10 flex gap-0.5 sm:gap-1 tracking-tighter"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        <span className="text-white">WHAT'S</span>
                        <span className="relative left-[12px] z-10 text-[#C772FF]">ON</span>

                    </motion.div>
                </div>
            </div>

            {/* Header: WHAT'S ON
            <div className="container mx-auto px-4 sm:px-6 md:px-[26px] mb-8 md:mb-16 relative pt-6 md:pt-10"> */}
                {/* <div className="font-gothic text-[50px] sm:text-[80px] md:text-[130px] lg:text-[180px] leading-[0.8] uppercase flex flex-wrap items-baseline gap-2 md:gap-4 select-none">

                    WHAT'S - White Front, Purple Outline Shadow */}
                    {/* <div className="relative">
                        <span className="relative z-10 text-white">WHAT'S</span>
                        <span
                            className="absolute top-0 left-0 translate-x-[2px] md:translate-x-[-12px] translate-y-[2px] md:translate-y-[12px] text-transparent z-0 select-none"
                            style={{ WebkitTextStroke: '1px #C772FF' }}
                        >
                            WHAT'S
                        </span>
                    </div> */}

                    {/* ON - Purple Front, White Solid Shadow */}
                    {/* <div className="relative">
                        <span className="relative left-[2px] z-10 text-[#C772FF]">ON</span>
                        <span
                            className="absolute top-0 left-[2px] -translate-x-[2px] md:-translate-x-[12px] -translate-y-[1px] md:-translate-y-[-12px] text-white z-0 select-none"
                        >
                            ON
                        </span>
                    </div> */}
{/* 
                </div> */}

            {/* </div> */}


            <div className="container mx-auto px-4 sm:px-6 md:px-[26px] flex flex-col gap-12 md:gap-24">

                {/* === ITEM 1: IMPULSO 2026 === */}
                <div className="flex flex-col xl:flex-row items-start gap-6 md:gap-12 relative group border-b border-[#3d3d3d]/30 pb-8 md:pb-16">
                    {/* Poster */}
                    <div className="relative w-full sm:w-[300px] xl:w-[400px] flex-shrink-0 aspect-[3/4]">
                        <img src={impulsoPoster} alt="Impulso 2026" className="w-full h-full object-cover rounded-sm" />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col gap-4 md:gap-6 flex-grow pt-2">
                        {/* Title */}
                        <div className="font-gothic text-[48px] sm:text-[70px] md:text-[100px] lg:text-[130px] leading-[0.8] uppercase flex flex-wrap gap-2 md:gap-4 items-baseline">
                            <span className="text-white">IMPULSO</span>
                            <span className="text-[#463C8D]" style={{ WebkitTextStroke: '0.5px white' }}>2026</span>
                        </div>

                        {/* Description */}
                        <p className="text-gray-300 font-inter text-[14px] sm:text-[16px] md:text-[22px] font-light leading-relaxed max-w-4xl">
                          Welcome to IMPULSO 2026, the grand Sports fest of Gandhinagar University!
Be ready to showcase your games and athletics spirit and compete in an exciting lineup of sports? Gandhinagar University is thrilled to announce IMPULSO 2026, our annual Sports Week!                        </p>
Participation Fees: 300/- per player 
                        {/* Marquee */}
                         <div className="w-full py-3 md:py-4 overflow-hidden border-y border-white/5 bg-white/5 md:bg-transparent md:border-none">
                            <Marquee
                                text="<span class='text-[#d946ef]'>>></span> EXPLORE THE HEAT <span class='text-[#1f4e79]'>>></span> FEEL THE ENERGY <span class='text-[#eab308]'>>></span> ATHLETISM PRO MAX"
                                className="font-gothic text-[16px] sm:text-[20px] md:text-[32px] text-white tracking-wide uppercase"
                            />
                        </div>

                        {/* Register Button */}
                        <div className="mt-4 md:mt-8">
                           <Link 
  to="/impulso-2026" 
  className="bg-white text-[#463C8D] font-gothic text-[20px] sm:text-[28px] md:text-[40px] px-4 sm:px-6 md:px-8 py-2 uppercase hover:bg-[#C772FF] hover:text-white transition-colors flex items-center gap-2 md:gap-4 clip-path-slant z-10 relative w-fit"
>
    REGISTER NOW
    <img src="https://api.iconify.design/ph:arrow-right-bold.svg" alt="" className="w-4 h-4 md:w-6 md:h-6" />
</Link>
                        </div>
                    </div>
                </div>


                {/* === ITEM 2: TECHXTREME 2026 === */}
                <div className="flex flex-col xl:flex-row items-start gap-6 md:gap-12 relative group pb-8 md:pb-16">
                    {/* Poster */}
                    <div className="relative w-full sm:w-[300px] xl:w-[400px] flex-shrink-0 aspect-[3/4]">
                        <img src={techXtremePoster} alt="TechXtreme 2026" className="w-full h-full object-cover rounded-sm" />
                    </div>

                    {/* Content */}
                    <div className="flex flex-col gap-4 md:gap-6 flex-grow pt-2">
                        {/* Title - Both Outlined in Blue */}
                        <div className="font-gothic text-[48px] sm:text-[70px] md:text-[100px] lg:text-[130px] leading-[0.8] uppercase flex flex-wrap gap-2 md:gap-4 items-baseline">
                            <span className="text-white">TECHXTREME</span>
                            <span className="text-[#1f4e79]" style={{ WebkitTextStroke: '1px white' }}>2026</span>
                        </div>

                        {/* Description */}
                        <p className="text-gray-300 font-inter text-[14px] sm:text-[16px] md:text-[22px] font-light leading-relaxed max-w-4xl">
TechXtreme is a dynamic technical festival organized by Gandhinagar University, providing students with a platform to showcase their skills in programming, AI, cybersecurity, robotics, pharmacy, management, and sciences. The event fosters innovation through competitions, workshops, and expert talks, helping students gain real-world insights and hands-on experience. TechXtreme encourages creativity, collaboration, and learning, making it a hub for aspiring technologists and innovators.                        </p>

                        {/* Marquee - Blue Accents */}
                        <div className="w-full py-3 md:py-4 overflow-hidden border-y border-white/5 bg-white/5 md:bg-transparent md:border-none">
                            <Marquee
                                text="<span class='text-[#d946ef]'>>></span> EXPLORE THE HEAT <span class='text-[#1f4e79]'>>></span> FEEL THE ENERGY <span class='text-[#eab308]'>>></span> ATHLETISM PRO MAX"
                                className="font-gothic text-[16px] sm:text-[20px] md:text-[32px] text-white tracking-wide uppercase"
                            />
                        </div>

                        {/* Register Button - Dark Blue Theme */}
                        <div className="mt-4 md:mt-8">
                            <button className="bg-[white] text-[#1f4e79] font-gothic text-[20px] sm:text-[28px] md:text-[40px] px-4 sm:px-6 md:px-8 py-2 uppercase hover:bg-[#1f4e79] hover:text-white transition-colors flex items-center gap-2 md:gap-4">
                                Coming Soon..
                                 <img src="https://api.iconify.design/ph:arrow-right-bold.svg" alt="" className="w-4 h-4 md:w-6 md:h-6" />
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            {/* Add marquee animation style if not in tailwind config */}
            <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          animation: marquee 100s linear infinite;
        }
      `}</style>
        </div>
    );
}
