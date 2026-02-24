
const promPoster = '/assets/prom-night-poster.png';

export default function LiveNow() {
    return (
        <section className="relative w-full py-20 bg-black text-white overflow-hidden">
            <div className="container mx-auto px-5 md:px-10">

                {/* Header */}
                <div className="relative mb-16">
                    {/* "EVENTS" small text */}
                    <div className="absolute -top-6 left-1 font-gothic text-[12px] tracking-[4.5px] text-[#999] uppercase">
                        EVENTS
                    </div>
                    {/* LIVE NOW */}
                    <div className="flex items-center gap-2 sm:gap-4 font-gothic text-[48px] sm:text-[64px] md:text-[96px] leading-[0.8]">
                        <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>
                            LIVE
                        </span>
                        <span className="text-[#b9fff1]">
                            NOW
                        </span>
                    </div>
                    {/* Horizontal Line under header? Design context had a line. */}
                    <div className="w-[42px] h-[1px] bg-white mt-4 ml-1"></div>
                </div>

                {/* Cards Layout */}
                <div className="flex flex-col md:flex-row gap-8 items-center md:items-start justify-center">

                    {/* Card 1 */}
                    <div className="relative w-full max-w-[340px] h-[400px] md:h-[500px] flex-shrink-0 group cursor-pointer">
                        <img src={promPoster} alt="Prom Night" className="w-full h-full object-cover rounded-lg" />
                        <div className="absolute inset-x-0 bottom-8 flex justify-center">
                            <button className="bg-black text-white font-gothic text-[18px] md:text-[24px] uppercase tracking-[2px] md:tracking-[4px] px-4 md:px-8 py-2 border border-white/20 flex items-center gap-4 hover:bg-[#46ffda] hover:text-black transition-colors w-[90%] justify-between">
                                <span>EXPLORE NOW</span>
                                <span>→</span>
                            </button>
                        </div>
                    </div>

                    {/* Vertical Divider with "UPCOMING" */}
                    <div className="hidden md:flex flex-col items-center justify-center h-[500px] w-10 relative">
                        <div className="h-full w-[1px] bg-white/20"></div>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap">
                            <span className="font-gothic text-[40px] tracking-[2px] text-[#b9fff1] uppercase bg-black px-4">
                                UPCOMING
                            </span>
                        </div>
                    </div>

                    {/* Horizontal Divider for Mobile with "UPCOMING" */}
                    <div className="flex md:hidden items-center justify-center w-full py-4 relative">
                        <div className="w-full h-[1px] bg-white/20"></div>
                        <div className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap">
                            <span className="font-gothic text-[24px] tracking-[2px] text-[#b9fff1] uppercase bg-black px-4">
                                UPCOMING
                            </span>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="relative w-full max-w-[340px] h-[400px] md:h-[500px] flex-shrink-0 group cursor-pointer">
                        <img src={promPoster} alt="Prom Night" className="w-full h-full object-cover rounded-lg" />
                        <div className="absolute inset-x-0 bottom-8 flex justify-center">
                            <button className="bg-black text-white font-gothic text-[18px] md:text-[24px] uppercase tracking-[2px] md:tracking-[4px] px-4 md:px-8 py-2 border border-white/20 flex items-center gap-4 hover:bg-[#46ffda] hover:text-black transition-colors w-[90%] justify-between">
                                <span>EXPLORE NOW</span>
                                <span>→</span>
                            </button>
                        </div>
                    </div>

                    {/* Card 3 (if needed, but design shows 3 partly?) Let's add 3rd one properly */}
                    <div className="relative w-full max-w-[340px] h-[400px] md:h-[500px] flex-shrink-0 group cursor-pointer hidden xl:block">
                        <img src={promPoster} alt="Prom Night" className="w-full h-full object-cover rounded-lg" />
                        <div className="absolute inset-x-0 bottom-8 flex justify-center">
                            <button className="bg-black text-white font-gothic text-[24px] uppercase tracking-[4px] px-8 py-2 border border-white/20 flex items-center gap-4 hover:bg-[#46ffda] hover:text-black transition-colors w-[90%] justify-between">
                                <span>EXPLORE NOW</span>
                                <span>→</span>
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
