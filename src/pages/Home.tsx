
import Hero from '../components/Hero';
import GuSection1 from '../components/GuSection1';
import LiveNow from '../components/LiveNow';
import UpcomingEvent from '../components/UpcomingEvent';
import CelebratedMoments from '../components/CelebratedMoments';
import SeamlessGallery from '../components/SeamlessGallery';

export default function Home() {
    return (
        <>
            <main className="relative">
                {/* Helper container to match design width? or full width */}
                <Hero />

                <GuSection1 />

                {/* Upcoming Event Sidebar - Self-positioned component */}
                <div className="absolute top-[105px] right-0 z-30">
                    <UpcomingEvent />
                </div>
                {/* Live Now Section */}
                <LiveNow />
                
                <SeamlessGallery />

                {/* Celebrated Moments with Bento Grid */}
                <CelebratedMoments />

            </main>
        </>
    );
}
