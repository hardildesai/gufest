
const impulsoPoster = '/assets/whatson-img-baseball.png';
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

            {/* Header: WHAT'S ON */}
            <div className="container mx-auto px-4 sm:px-6 md:px-[26px] mb-8 md:mb-16 relative pt-6 md:pt-10">
                <div className="font-gothic text-[50px] sm:text-[80px] md:text-[130px] lg:text-[180px] leading-[0.8] uppercase flex flex-wrap items-baseline gap-2 md:gap-4 select-none">

                    {/* WHAT'S - White Front, Purple Outline Shadow */}
                    <div className="relative">
                        <span className="relative z-10 text-white">WHAT'S</span>
                        <span
                            className="absolute top-0 left-0 translate-x-[2px] md:translate-x-[3px] translate-y-[2px] md:translate-y-[3px] text-transparent z-0 select-none"
                            style={{ WebkitTextStroke: '1px #b087ff' }}
                        >
                            WHAT'S
                        </span>
                    </div>

                    {/* ON - Purple Front, White Solid Shadow */}
                    <div className="relative">
                        <span className="relative z-10 text-[#b087ff]">ON</span>
                        <span
                            className="absolute top-0 left-0 -translate-x-[2px] md:-translate-x-[4px] -translate-y-[1px] md:-translate-y-[2px] text-white z-0 select-none"
                        >
                            ON
                        </span>
                    </div>

                </div>

                {/* Decorative Line and Small Text */}
                <div className="w-full h-[1px] bg-[#3d3d3d] mt-4 md:mt-6 relative">
                    <div className="absolute top-[-10px] right-0 text-[8px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.3em] font-gothic text-[#666]">ON THE SCHEDULE</div>
                </div>
            </div>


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
                            <span className="text-transparent" style={{ WebkitTextStroke: '1px #5b46a6' }}>2026</span>
                        </div>

                        {/* Description */}
                        <p className="text-gray-300 font-spartan text-[14px] sm:text-[16px] md:text-[22px] font-light leading-relaxed max-w-4xl">
                            The main objective of this event is to help students and faculty members enjoy games together so that they get exercise, learn how to play cooperatively and develop self-esteem. It enhances physical and mental abilities and helps them achieve the goals of their life.
                        </p>

                        {/* Marquee */}
                        <div className="w-full py-3 md:py-4 overflow-hidden border-y border-white/5 bg-white/5 md:bg-transparent md:border-none">
                            <Marquee
                                text="<span class='text-[#d946ef]'>>></span> EXPLORE THE HEAT <span class='text-[#d946ef]'>>></span> FEEL THE ENERGY <span class='text-[#d946ef]'>>></span> ATHLETISM PRO MAX"
                                className="font-gothic text-[16px] sm:text-[20px] md:text-[32px] text-white tracking-wide uppercase"
                            />
                        </div>

                        {/* Register Button */}
                        <div className="mt-4 md:mt-8">
                            <button className="bg-white text-black font-gothic text-[20px] sm:text-[28px] md:text-[40px] px-4 sm:px-6 md:px-8 py-2 uppercase hover:bg-[#d946ef] hover:text-white transition-colors flex items-center gap-2 md:gap-4 clip-path-slant z-10 relative">
                                REGISTER NOW
                                <img src="https://api.iconify.design/ph:arrow-right-bold.svg" alt="" className="w-4 h-4 md:w-6 md:h-6" />
                            </button>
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
                            <span className="text-transparent" style={{ WebkitTextStroke: '1px #1f4e79' }}>TECHXTREME</span>
                            <span className="text-transparent" style={{ WebkitTextStroke: '1px #1f4e79' }}>2026</span>
                        </div>

                        {/* Description */}
                        <p className="text-gray-300 font-spartan text-[14px] sm:text-[16px] md:text-[22px] font-light leading-relaxed max-w-4xl">
                            the Uttarayan festival is a vibrant, inclusive event that fosters community bonding, cultural exchange, and a sense of shared identity among a diverse student body. Universities often host kite-flying events on campus, blending traditional celebration with modern academic and social life.
                        </p>

                        {/* Marquee - Blue Accents */}
                        <div className="w-full py-3 md:py-4 overflow-hidden border-y border-white/5 bg-white/5 md:bg-transparent md:border-none">
                            <Marquee
                                text="<span class='text-[#d946ef]'>>></span> EXPLORE THE HEAT <span class='text-[#1f4e79]'>>></span> FEEL THE ENERGY <span class='text-[#eab308]'>>></span> ATHLETISM PRO MAX"
                                className="font-gothic text-[16px] sm:text-[20px] md:text-[32px] text-white tracking-wide uppercase"
                            />
                        </div>

                        {/* Register Button - Dark Blue Theme */}
                        <div className="mt-4 md:mt-8">
                            <button className="border border-[#1f4e79] bg-[#0a101f] text-white font-gothic text-[20px] sm:text-[28px] md:text-[40px] px-4 sm:px-6 md:px-8 py-2 uppercase hover:bg-[#1f4e79] transition-colors flex items-center gap-2 md:gap-4">
                                REGISTER NOW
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
