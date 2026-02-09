import { useState } from 'react';
import { UserPlus, Download } from 'lucide-react';
import type { Sport } from '../data/sports';

interface SportsCardProps {
  sport: Sport;
  onRegister: () => void;
}

const SportsCard = ({ sport, onRegister }: SportsCardProps) => {
  // State to handle image loading transition
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleDownloadRulebook = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (sport.rulebook) {
      window.open(sport.rulebook, '_blank');
    } else {
      alert(`Rule book for ${sport.name} coming soon!`);
    }
  };

  const handleRegisterClick = () => {
    onRegister();
  };

  return (
    <div className="group relative bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-[#D2B057]/70 transition-all duration-300 hover:shadow-2xl hover:shadow-[#D2B057]/20 flex flex-col">
      <div className="h-48 overflow-hidden relative bg-gray-800">
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10" />
        
        {/* OPTIMIZED IMAGE */}
        <img
          src={sport.image}
          alt={sport.name}
          loading="lazy"      // 1. Lazy load: Only download when scrolled near
          decoding="async"    // 2. Decode off main thread
          onLoad={() => setImageLoaded(true)} // 3. Fade-in effect
          className={`w-full h-full object-cover transform group-hover:scale-110 transition-all duration-700 
            ${imageLoaded ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'}
          `}
        />

        <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md p-2 rounded-full text-[#D2B057] border border-[#D2B057]/40">
          <sport.icon size={24} />
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow relative z-20 -mt-12">
        <div className="flex-grow">
          <span className="text-xs font-bold text-[#D2B057] uppercase tracking-wider mb-1 block">
            {sport.category}
          </span>

          <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
            {sport.name}
          </h3>

          <p className="text-gray-400 text-sm mb-6">
            Compete for glory in the ultimate {sport.name.toLowerCase()} showdown.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-auto">
          {/* Gold Register Button */}
          <button
            onClick={handleRegisterClick}
            className="flex items-center justify-center gap-2 bg-[#D2B057] text-black py-2 px-4 rounded-lg font-bold hover:bg-[#c3a04e] transition-colors text-sm shadow-lg shadow-[#D2B057]/30"
          >
            <UserPlus size={16} />
            Register
          </button>

          {/* Dark Rules Button */}
          <button
            onClick={handleDownloadRulebook}
            className="flex items-center justify-center gap-2 bg-gray-800 text-white border border-[#D2B057]/40 py-2 px-4 rounded-lg font-medium hover:bg-gray-700 hover:border-[#D2B057]/60 transition-all text-sm"
          >
            <Download size={16} />
            Rules
          </button>
        </div>

        {/* Sport-wise coordinators */}
        {sport.coordinators && sport.coordinators.length > 0 && (
          <div className="mt-4 pt-3 border-t border-gray-800 text-[11px] text-gray-400">
            <p className="uppercase text-[#D2B057] font-semibold tracking-wide mb-1">
              Coordinators
            </p>
            <ul className="space-y-1">
              {sport.coordinators.map((c, index) => (
                <li key={`${sport.id}-coord-${index}`}>
                  <span className="text-white font-semibold">{c.name}</span>{' '}
                  –{' '}
                  <a
                    href={`tel:${c.phone}`}
                    className="text-[#D2B057] hover:underline"
                  >
                    {c.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default SportsCard;