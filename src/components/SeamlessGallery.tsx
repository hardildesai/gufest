import{ useLayoutEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

// --- YOUR IMAGES (Add as many or as few as you want here) ---
const RAW_IMAGES = [
  "https://storageblobcms001.blob.core.windows.net/events/1766078758328-Ratriafternavratri.png",
  "https://storageblobcms001.blob.core.windows.net/events/1766078884142-Internal_Hackathon_SIH_2025.png",
  "https://storageblobcms001.blob.core.windows.net/events/1766077318267-Prom_Poster.jpg",
  // You can add more here...
];

const SeamlessGallery: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLUListElement>(null);
  const animateToRef = useRef<((direction: number) => void) | null>(null);
  const timerRef = useRef<gsap.core.Tween | null>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);

  // --- AUTOMATIC DUPLICATION LOGIC ---
  // This ensures we always have enough items for the loop (minimum ~15)
  const displayImages = useMemo(() => {
    const MIN_ITEMS = 15; // Minimum cards needed for smooth animation
    if (RAW_IMAGES.length === 0) return [];
    
    let extendedList = [...RAW_IMAGES];
    while (extendedList.length < MIN_ITEMS) {
      extendedList = [...extendedList, ...RAW_IMAGES];
    }
    return extendedList;
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!cardsRef.current) return;

      const items = gsap.utils.toArray<HTMLLIElement>(cardsRef.current.children);
      
      // Safety check
      if (items.length === 0) return;

      gsap.to(items.map(el => el.querySelector('img')), { opacity: 1, duration: 1, delay: 0.1 });

      // Spacing is determined by how many items we actually have to ensure a full circle
      // 0.1 is a good density, but we ensure it fits perfectly into 1
      const spacing = Math.max(0.1, 1 / items.length); 
      
      const seamlessLoop = buildSeamlessLoop(items, spacing, gsap);
      const playhead = { time: 0 }; 

      const scrollToTime = (newTime: number, duration: number = 0.8, onComplete?: () => void) => {
        if (animationRef.current) animationRef.current.kill();
        
        animationRef.current = gsap.to(playhead, {
          time: newTime,
          duration: duration,
          ease: "power2.inOut", 
          onUpdate: () => seamlessLoop.time(playhead.time),
          onComplete: onComplete
        });
      };

      const nextSlide = () => {
        const nextTime = playhead.time + spacing;
        scrollToTime(nextTime, 1, startTimer); 
      };

      const startTimer = () => {
        if (timerRef.current) timerRef.current.kill();
        timerRef.current = gsap.delayedCall(3, nextSlide);
      };

      animateToRef.current = (direction: number) => {
        if (timerRef.current) timerRef.current.kill();
        if (animationRef.current) animationRef.current.kill();
        
        const targetTime = Math.round((playhead.time + direction * spacing) / spacing) * spacing;
        scrollToTime(targetTime, 0.5, startTimer); 
      };

      startTimer();

    }, wrapperRef);

    return () => ctx.revert();
  }, [displayImages]); // Re-run if displayImages changes

  const handlePosterClick = (e: React.MouseEvent) => {
    if (!animateToRef.current) return;
    const screenCenter = window.innerWidth / 2;
    const direction = e.clientX < screenCenter ? -1 : 1;
    animateToRef.current(direction);
  };

  return (
    <div 
      ref={wrapperRef} 
      className="relative w-full h-[500px] md:h-[700px] overflow-hidden bg-black"
    >
        
      <ul 
        ref={cardsRef} 
        onClick={handlePosterClick}
        style={{
            position: 'absolute',
            width: 'clamp(280px, 70vw, 33rem)',   
            height: 'clamp(350px, 60vh, 40rem)',
            top: '50%',       
            left: '50%',     
            transform: 'translate(-50%, -50%)',
            padding: 0,
            margin: 0,
            listStyle: 'none'
        }}
      >
        {/* Render the auto-extended list */}
        {displayImages.map((src, index) => (
          <li 
            key={index} 
            className="absolute top-0 left-0 w-full h-full rounded-[2rem] flex items-center justify-center cursor-pointer pointer-events-auto mt-10"
          >
            <img 
              src={src} 
              alt={`Poster ${index}`} 
              className="max-w-full max-h-full rounded-[0.8rem] object-contain opacity-0"
            />
          </li>
        ))}
      </ul>

      {/* HEADER */}
      <div className="flex items-center justify-center w-full relative py-12 absolute top-0 z-10">
        <div className="w-full h-[1px] bg-white/20"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap">
            <span className="font-gothic text-[24px] md:text-[40px] tracking-[2px] text-[#b9fff1] uppercase bg-black px-4">
                PREVIOUS EVENTS
            </span>
        </div>
      </div>

      {/* CONTROLS */}
      <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-center gap-1 sm:gap-2 px-3 py-2 rounded-full bg-neutral-900/40 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] ring-1 ring-white/5">
            
            <button 
                onClick={() => animateToRef.current && animateToRef.current(-1)}
                className="group relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full hover:bg-white/10 transition-all duration-300 active:scale-95"
                aria-label="Previous"
            >
                <svg className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
                </svg>
            </button>

            <Link 
              to="/whats-on" 
              className="px-4 sm:px-8 border-l border-r border-white/10 h-6 flex items-center hover:bg-white/5 transition-colors cursor-pointer"
            >
              <span className="text-[10px] sm:text-xs font-medium tracking-[0.25em] text-white/90 uppercase select-none">
                What's On
              </span>
            </Link>

            <button 
                onClick={() => animateToRef.current && animateToRef.current(1)}
                className="group relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full hover:bg-white/10 transition-all duration-300 active:scale-95"
                aria-label="Next"
            >
                <svg className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
                </svg>
            </button>

        </div>
      </div>
    </div>
  );
};

// --- Helper (Unchanged) ---
function buildSeamlessLoop(items: HTMLElement[], spacing: number, gsap: any) {
  let overlap = Math.ceil(1 / spacing), 
      startTime = items.length * spacing + 0.5, 
      loopTime = (items.length + overlap) * spacing + 1, 
      rawSequence = gsap.timeline({paused: true}), 
      seamlessLoop = gsap.timeline({ 
        paused: true,
        repeat: -1, 
        onRepeat() { 
          // @ts-ignore
          this._time === this._dur && (this._tTime += this._dur - 0.01);
        }
      }),
      l = items.length + overlap * 2,
      time = 0,
      i, index, item;

  gsap.set(items, {xPercent: 400, opacity: 0, scale: 0});

  for (i = 0; i < l; i++) {
    index = i % items.length;
    item = items[index];
    time = i * spacing;
    rawSequence.fromTo(item, {scale: 0, opacity: 0}, {scale: 1, opacity: 1, zIndex: 100, duration: 0.5, yoyo: true, repeat: 1, ease: "power1.in", immediateRender: false}, time)
               .fromTo(item, {xPercent: 400}, {xPercent: -400, duration: 1, ease: "none", immediateRender: false}, time);
    // @ts-ignore
    i <= items.length && seamlessLoop.add("label" + i, time);
  }
  
  rawSequence.time(startTime);
  seamlessLoop.to(rawSequence, {
    time: loopTime,
    duration: loopTime - startTime,
    ease: "none"
  }).fromTo(rawSequence, {time: overlap * spacing + 1}, {
    time: startTime,
    duration: startTime - (overlap * spacing + 1),
    immediateRender: false,
    ease: "none"
  });
  return seamlessLoop;
}

export default SeamlessGallery;