'use client';

import { useState } from 'react';
import { User, Users } from 'lucide-react';
import HeroSection from './HeroSection';
import SportsCard from './SportsCard';
import RegistrationView from '../components/registration/nInDoorRegistrationView';
import RegistrationView2 from '../components/registration/nOutDoorRegistrationView';
import { sportsData } from '../data/sports';


type ViewState = 'landing' | 'indoor' | 'outdoor';


// Local Section Header Component
const SectionHeader = ({ title, icon: Icon }: { title: string; icon: any }) => (
  <div className="flex items-center gap-3 mb-8 border-b border-gray-800 pb-4">
    <div className="p-2 bg-[#D2B057]/10 rounded-lg">
      <Icon className="text-[#D2B057]" size={28} />
    </div>
    <h2
      className={`
        font-sports
        text-2xl md:text-3xl font-bold text-white tracking-[0.16em] uppercase
      `}
    >
      {title}
    </h2>
  </div>
);

export default function nonGUSportsLanding() {
const [currentView, setCurrentView] = useState<ViewState>('landing');


const handleNavigateToRegister = (venue: 'indoor' | 'outdoor') => {
  setCurrentView(venue);
};


  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  const singles = sportsData.filter((s) => s.category === 'Singles');
  const doubles = sportsData.filter((s) => s.category === 'Doubles/Mixers');

if (currentView === 'indoor') {
  return <RegistrationView onBack={handleBackToLanding} />;
}

if (currentView === 'outdoor') {
  return <RegistrationView2 onBack={handleBackToLanding} />;
}


  return (
    <div className="min-h-screen bg-black text-gray-100">
      <div className="animate-in fade-in duration-500">
        <HeroSection />

        <main id="events-section" className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h2
              className={`
                font-sports
                text-3xl md:text-4xl lg:text-5xl font-bold text-white
                tracking-[0.18em] uppercase mb-4
              `}
            >
              Select Your Arena
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Choose your category below. Whether you fight alone or with a partner,
              glory awaits at Gandhinagar University.
            </p>
          </div>

          <section className="mb-20">
            <SectionHeader title="Singles Events" icon={User} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {singles.map((sport) => (
                <SportsCard
                  key={sport.id}
                  sport={sport}
                  onRegister={() => handleNavigateToRegister(sport.venueType)}
                />
              ))}
            </div>
          </section>

          <section>
            <SectionHeader title="Doubles/Mixers & Team" icon={Users} />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {doubles.map((sport) => (
                <SportsCard
                  key={sport.id}
                  sport={sport}
                  onRegister={() => handleNavigateToRegister(sport.venueType)}
                />
              ))}
            </div>
            {/* <p className="text-gray-400 max-w-2xl mx-auto mt-8 text-center">
              More Sports Coming Soon!
            </p> */}
          </section>
        </main>
      </div>
    </div>
  );
}
