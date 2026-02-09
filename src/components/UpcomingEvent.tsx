// import { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';
// import CountdownTimer from './CountdownTimer';

// const baseballPlayer = '/assets/baseball_player.png';
// const chevronLeft = '/assets/chevron_left.png';

// export default function UpcomingEvent() {
//     const [isExpanded, setIsExpanded] = useState(true);
//     const [isVisible, setIsVisible] = useState(true);

//     // Hide when scrolled past hero section
//     useEffect(() => {
//         const handleScroll = () => {
//             const heroHeight = 720;
//             const scrollPosition = window.scrollY;
//             setIsVisible(scrollPosition < heroHeight - 100);
//         };

//         window.addEventListener('scroll', handleScroll);
//         handleScroll(); 
//         return () => window.removeEventListener('scroll', handleScroll);
//     }, []);

//     return (
//         <motion.div
//             initial={{ x: 100, opacity: 0 }}
//             animate={{
//                 x: isVisible ? 0 : 100,
//                 opacity: isVisible ? 1 : 0,
//                 width: isExpanded ? '531px' : '150px'
//             }}
//             transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
//             className="fixed top-[105px] right-0 h-[546px] z-40 hidden lg:block"
//         >
//             {/* Toggle Button */}
//             <button
//                 onClick={() => setIsExpanded(!isExpanded)}
//                 className={`
//                     absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full 
//                     w-10 h-20 flex items-center justify-center 
//                     cursor-pointer z-50
//                     hover:scale-110 transition-transform
//                 `}
//             >
//                 <img
//                     src={chevronLeft}
//                     alt="Toggle"
//                     className={`w-6 h-6 object-contain transition-transform duration-500 ${isExpanded ? 'rotate-180' : 'rotate-0'}`}
//                 />
//             </button>

//             {/* Main Panel Content */}
//             <div className="relative w-full h-full bg-black/60 backdrop-blur-md rounded-l-[15px] overflow-hidden text-white border-l border-white/10 flex items-center">

//                 {/* COUNTDOWN TIMER COMPONENT
//                    - We pass the EXACT classes from your original code here.
//                    - 'absolute left-[30px]' ensures the position is identical.
//                 */}
//                 <div className={`transition-all duration-500 z-10
//                     ${isExpanded ? 'absolute left-[30px]' : 'w-full flex justify-center'}
//                 `}>
//                     <CountdownTimer 
//                         targetDate="2025-12-25T00:00:00"
//                         // 1. Container: Vertical column, exact gap of 6 (24px)
//                         className="flex-col !gap-6" 
//                         // 2. Numbers: Exact 48px size
//                         numberClassName="text-[48px]"
//                         // 3. Labels: Exact 18px size, 3px tracking, 24px top margin (mt-6)
//                         labelClassName="text-[15px] sm:text-[18px] mt-6 tracking-[3px]"
//                     />
//                 </div>

//                 {/* Full Content (Visible when expanded) */}
//                 <div className={`transition-opacity duration-500 ${isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
//                     {/* Title */}
//                     <div className="absolute top-[30px] right-[31px]">
//                         <h2 className="font-gothic text-[14px] tracking-[4px] leading-tight text-white/60">UPCOMING EVENT</h2>
//                     </div>

//                     {/* Event Details */}
//                     <div className="absolute top-[48px] left-[145px]">
//                         <div className="font-gothic text-[16px] text-[#dda2ff] tracking-wide">ANNUAL SPORTS WEEK</div>
//                         <div className="font-lockonvelline text-[90px] text-[#c772ff] leading-[0.8]">IMPULSO</div>
//                         <div className="font-gothic text-[18px] mt-2 tracking-wide">GU 2026</div>
//                     </div>

//                     {/* Baseball Player Image */}
//                     <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[400px] w-[280px] flex justify-center items-end">
//     <img 
//         src={baseballPlayer} 
//         alt="Baseball Player" 
//         className="object-contain w-full h-full opacity-70" 
//     />
// </div>
//                 </div>

//             </div>
//         </motion.div>
//     );
// }

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CountdownTimer from './CountdownTimer';
import { eventAPI } from '../utils/eventApi';

const chevronLeft = '/assets/chevron_left.png';

export default function UpcomingEvent() {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const [event, setEvent] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load event from API
    const loadEvent = async () => {
      try {
        const response = await eventAPI.getUpcomingEvent();
        setEvent(response.data.data);
      } catch (error) {
        console.error('Failed to load event:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadEvent();
  }, []);

  // Handle scroll
  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = 720;
      const scrollPosition = window.scrollY;
      setIsVisible(scrollPosition < heroHeight - 100);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isLoading || !event) return null;

  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{
        x: isVisible ? 0 : 100,
        opacity: isVisible ? 1 : 0,
        width: isExpanded ? '531px' : '150px'
      }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-[105px] right-0 h-[546px] z-40 hidden lg:block"
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`
          absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full 
          w-10 h-20 flex items-center justify-center 
          cursor-pointer z-50
          hover:scale-110 transition-transform
        `}
      >
        <img
          src={chevronLeft}
          alt="Toggle"
          className={`w-6 h-6 object-contain transition-transform duration-500 ${
            isExpanded ? 'rotate-180' : 'rotate-0'
          }`}
        />
      </button>

      {/* Main Panel Content */}
      <div className="relative w-full h-full bg-black/60 backdrop-blur-md rounded-l-[15px] overflow-hidden text-white border-l border-white/10 flex items-center">
        {/* Countdown Timer */}
        <div
          className={`transition-all duration-500 z-10
            ${isExpanded ? 'absolute left-[30px]' : 'w-full flex justify-center'}
          `}
        >
          <CountdownTimer
            targetDate={event.eventDate}
            className="flex-col !gap-6"
            numberClassName="text-[48px]"
            labelClassName="text-[15px] sm:text-[18px] mt-6 tracking-[3px]"
          />
        </div>

        {/* Full Content (Visible when expanded) */}
        <div
          className={`transition-opacity duration-500 ${
            isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Title */}
          <div className="absolute top-[30px] right-[31px]">
            <h2 className="font-gothic text-[14px] tracking-[4px] leading-tight text-white/60">
              UPCOMING EVENT
            </h2>
          </div>

          {/* Event Details */}
          <div className="absolute top-[48px] left-[145px]">
            <div className="font-gothic text-[16px] text-[#dda2ff] tracking-wide">
              {event.subtitle}
            </div>
            <div className="font-lockonvelline text-[90px] text-[#c772ff] leading-[0.8]">
              {event.title}
            </div>
            <div className="font-gothic text-[18px] mt-2 tracking-wide">
              GU {event.year}
            </div>
          </div>

          {/* Event Poster Image */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[400px] w-[280px] flex justify-center items-end">
            <img
              src={event.posterUrl}
              alt={event.title}
              className="object-contain w-full h-full opacity-70"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}