import { useState, useEffect } from 'react';
import CountdownTimer from './CountdownTimer';
import { liveEventAPI } from '../utils/liveEventApi';

// Reusable Card Component
const EventCard = ({ event, isLive = false }: { event: any; isLive?: boolean }) => (
  <div className="relative w-full md:w-[340px] h-[500px] flex-shrink-0 group cursor-pointer overflow-hidden rounded-lg shadow-2xl">
    <img 
      src={event.posterUrl} 
      alt={event.title} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
      onError={(e) => {
        (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22340%22 height=%22500%22%3E%3Crect fill=%22%23333%22 width=%22340%22 height=%22500%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23999%22 font-size=%2220%22%3ENo Image%3C/text%3E%3C/svg%3E';
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
    
    {/* --- LIVE BADGE (Only shows if isLive is true) --- */}
    {isLive && (
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-red-600/90 text-white px-3 py-1 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(220,38,38,0.6)]">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
        <span className="text-[12px] font-bold tracking-widest">LIVE</span>
      </div>
    )}
    
    <div className="absolute inset-x-0 bottom-8 flex justify-center z-10">
      <a 
        href={event.link || '#'} 
        className="bg-black text-white font-gothic text-[24px] uppercase tracking-[4px] px-8 py-2 border border-white/20 flex items-center gap-4 hover:bg-[#46ffda] hover:text-black transition-colors w-[90%] justify-between"
      >
        <span>EXPLORE NOW</span>
        <span>→</span>
      </a>
    </div>
  </div>
);

export default function LiveNow() {
  const [liveEvents, setLiveEvents] = useState<any[]>([]); 
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadEvents();
    const interval = setInterval(loadEvents, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadEvents = async () => {
    try {
      // Use the robust fetching logic
      const response = await liveEventAPI.getAllLiveEvents ? await liveEventAPI.getAllLiveEvents() : await liveEventAPI.getEventsInfo();
      const allEvents = response.data.data || [];
      
      const live = Array.isArray(allEvents) 
        ? allEvents.filter((e: any) => e.isLive) 
        : allEvents.live ? [allEvents.live] : [];
      
      const upcoming = Array.isArray(allEvents)
        ? allEvents.filter((e: any) => !e.isLive && e.isActive)
        : allEvents.upcoming || [];
      
      setLiveEvents(live);
      setUpcomingEvents(upcoming.slice(0, 3));
      setError("");
    } catch (error) {
      console.error("Failed to load events:", error);
      try {
        const response = await liveEventAPI.getEventsInfo();
        setLiveEvents(response.data.data.live ? [response.data.data.live] : []);
        setUpcomingEvents(response.data.data.upcoming.slice(0, 3));
      } catch (fallbackError) {
        setError("Failed to load events");
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <section className="relative w-full py-20 bg-black text-white overflow-hidden">
        <div className="container mx-auto px-5 flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <p className="text-gray-400">Loading events...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error && liveEvents.length === 0 && upcomingEvents.length === 0) {
    return (
      <section className="relative w-full py-20 bg-black text-white overflow-hidden">
        <div className="container mx-auto px-5 flex items-center justify-center min-h-96">
          <div className="text-center">
            <p className="text-gray-400 mb-4">{error}</p>
            <p className="text-gray-600 text-sm">No events available at the moment.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full py-20 bg-black text-white overflow-hidden">
      <div className="container mx-auto px-5 md:px-10">

        {/* Header */}
        <div className="relative mb-24">
          <div className="absolute -top-6 left-1 font-gothic text-[12px] tracking-[4.5px] text-[#999] uppercase">
            EVENTS
          </div>
          <div className="flex items-center gap-4 font-gothic text-[96px] leading-[0.8]">
            <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>LIVE</span>
            <span className="text-[#b9fff1]">NOW</span>
          </div>
          <div className="w-[42px] h-[1px] bg-white mt-4 ml-1"></div>
        </div>

        {/* --- MAIN LAYOUT START --- */}
        <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-center">

          {/* 1. LEFT SIDE: Live Events Logic */}
          <div className="flex-shrink-0 flex justify-center">
            {liveEvents.length > 0 ? (
              <div className="flex flex-col gap-8">
                {liveEvents.length === 1 ? (
                  // Single Event Logic (Timer Left + Card Right)
                  <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 flex-shrink-0">
                    
                    {/* Mobile Timer */}
                    <div className="flex md:hidden w-full justify-center">
                      <CountdownTimer 
                        targetDate={liveEvents[0].eventDate}
                        className="flex-row gap-6" 
                        numberClassName="text-[32px] leading-none text-center" 
                        labelClassName="text-[15px] mt-6 tracking-[2px] text-neutral-400 text-center"
                      />
                    </div>
                    
                    {/* Desktop Timer */}
                    <div className="hidden md:flex flex-col justify-center h-[500px]">
                      <CountdownTimer 
                        targetDate={liveEvents[0].eventDate}
                        className="flex-col !gap-12" 
                        numberClassName="text-[60px] leading-[0.9] text-center mb-4" 
                        labelClassName="text-[12px] mt-4 tracking-[3px] text-neutral-400 text-center"
                      />
                    </div>

                    {/* Live Card */}
                    <EventCard event={liveEvents[0]} isLive={true} />
                  </div>
                ) : (
                  // Multiple Events Logic (Grid)
                  <div className="space-y-8">
                    <div className="flex flex-col md:flex-row gap-8 justify-center flex-wrap">
                      {liveEvents.map((event) => (
                        <EventCard key={event.id} event={event} isLive={true} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              // No Live Events Placeholder
              <div className="flex items-center justify-center w-full md:w-[340px] h-[500px] rounded-lg bg-gray-900 border border-gray-800">
                <p className="text-gray-500 text-center">No live event at the moment</p>
              </div>
            )}
          </div>

          {/* 2. MIDDLE: Vertical Divider "UPCOMING" */}
          {liveEvents.length > 0 && upcomingEvents.length > 0 && (
            <>
              {/* Desktop Vertical Divider */}
              <div className="hidden lg:flex flex-col items-center justify-center min-h-[500px] w-10 relative flex-shrink-0 mx-4">
                <div className="h-full w-[1px] bg-white/20"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap">
                  <span className="font-gothic text-[40px] tracking-[2px] text-[#b9fff1] uppercase bg-black px-4">
                    UPCOMING
                  </span>
                </div>
              </div>

              {/* Mobile Horizontal Divider */}
              <div className="lg:hidden w-full h-[1px] bg-white/20 my-8 relative">
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-gothic text-[24px] tracking-[2px] text-[#b9fff1] uppercase bg-black px-4">
                  UPCOMING
                </span>
              </div>
            </>
          )}

          {/* 3. RIGHT SIDE: Upcoming Events List */}
          {upcomingEvents.length > 0 && (
            <div className="w-full lg:w-auto flex flex-col gap-8 lg:gap-6">
              {/* First row - up to 2 cards */}
              <div className="flex flex-col md:flex-row gap-8 justify-center">
                {upcomingEvents.slice(0, 2).map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
              
              {/* Second row - remaining card (if 3 events) */}
              {upcomingEvents.length > 2 && (
                <div className="flex flex-col md:flex-row gap-8 justify-center">
                  <EventCard event={upcomingEvents[2]} />
                </div>
              )}
            </div>
          )}

        </div>
        {/* --- MAIN LAYOUT END --- */}

      </div>
    </section>
  );
}