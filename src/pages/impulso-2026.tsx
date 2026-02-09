'use client';

import { useState } from 'react';
import HeroSection2 from '../components/MHeroSection';
import GUSportsLanding from '../components/GUimpulso-2026';
import NonGUSportsLanding from '../components/Outimpulso-2026';



export default function Page() {
  const [view, setView] = useState<'landing' | 'gu-student' | 'external-student'>('landing');

  return (
    <div className="min-h-screen bg-black text-gray-100">

      
      
      {view === 'landing' && (
        <HeroSection2 onSelectCategory={(cat) => setView(cat)} />
      )}

      {view === 'gu-student' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
           <GUSportsLanding />
           {/* Optional Back Button */}
           <button onClick={() => setView('landing')} className="fixed bottom-10 left-6 z-50 border border-black/10 bg-[#D2B057]/60 text-black px-12 py-3  font-bold">Home</button>
        </div>
      )}

      {view === 'external-student' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <NonGUSportsLanding />
          <button onClick={() => setView('landing')} className="fixed bottom-10 left-6 z-50 border border-black/10 bg-[#D2B057]/60 text-black px-12 py-3  font-bold">Home</button>
        </div>
      )}
    </div>
  );
}