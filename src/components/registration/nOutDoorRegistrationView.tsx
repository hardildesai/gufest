'use client';

import  { useState, useEffect } from 'react';
import { 

  MapPin,
  AlertTriangle,
  Info,
  Calendar,
  ExternalLink,
  Edit3,
  FileText,
  CheckSquare,
  ArrowBigRightDash,
  CheckCircle
} from 'lucide-react';

interface RegistrationViewProps {
  onBack: () => void;
}

const RegistrationView2 = ({ onBack }: RegistrationViewProps) => {
  const [isAgreed, setIsAgreed] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleFinalRegisterClick = () => {
    if (!isAgreed) return;
    const googleFormUrl =
      "https://forms.gle/LisTWjBdvtxkScVU7";
    window.open(googleFormUrl, '_blank');
  };

  // 🔽 NEW: Download both Outdoor forms with one click
  const handleDownloadOutdoorForms = () => {
    const files = [
      "/forms/impulso-registration-form.pdf",
      "/forms/impulso-undertaking-form.pdf",
    ];

    files.forEach((file) => {
      const link = document.createElement("a");
      link.href = file;
      link.download = file.split("/").pop() || "form.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };
const commonRule = () => {
    const files = [
      "/forms/impulso-common-rules.pdf",
    ];

    files.forEach((file) => {
      const link = document.createElement("a");
      link.href = file;
      link.download = file.split("/").pop() || "form.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  };
  return (
    <div className="min-h-screen bg-black text-gray-100 font-sans py-12 px-4 relative overflow-hidden">

      {/* Back Button */}
     {/* Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-[#D2B057]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative   mt-16 md:mt-20"> {/* Added more top margin here */}
        
        {/* Adjusted Back Button: Changed from fixed to absolute */}
        <div className="mb-8 flex">
          <button
            onClick={onBack}
           className="fixed bottom-10 left-48 z-50 border border-black/10 bg-[#D2B057]/60 text-black px-12 py-3  font-bold">Events</button>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1
            className={`
              font-sports
              text-4xl md:text-6xl font-black text-white uppercase
              tracking-[0.18em] mb-4
            `}
          >
            Registration <span className="text-[#D2B057]">Guide</span>
          </h1>
          <p className="text-xl text-gray-400">IMPULSO 2026 • Gandhinagar University</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6 mb-8">

          {/* Card 1 – Outdoor Sports */}
          <div className="
  bg-gray-900 
  border border-gray-800 hover:border-[#D2B057]/60
  p-4 sm:p-6 lg:p-8
  rounded-2xl
  transition-all
  group
  w-full
  max-w-full
">

  {/* Header */}
  <div className="flex items-start sm:items-center gap-3 mb-4">
    <div className="
      p-2 sm:p-3
      bg-[#D2B057]/10 
      rounded-lg 
      text-[#D2B057] 
      group-hover:bg-[#D2B057] 
      group-hover:text-black 
      transition-colors
      flex-shrink-0
    ">
      <MapPin size={22} className="sm:hidden" />
      <MapPin size={24} className="hidden sm:block" />
    </div>

    <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
      <a
        href="https://www.google.com/maps/search/?api=1&query=Gandhinagar+University"
        target="_blank"
        rel="noopener noreferrer"
        className="underline hover:text-[#D2B057] transition"
      >
        Gandhinagar University
      </a>
    </h3>
  </div>

  {/* Date */}
  <h1 className="flex items-center gap-2 text-base sm:text-lg text-white mb-2">
  {/* Icon */}
  <Calendar size={18} className="sm:hidden text-[#D2B057]" />
  <Calendar size={20} className="hidden sm:block text-[#D2B057]" />
  <span className="font-semibold">
    09/02/2026 – 14/02/2026
  </span>
</h1>

  {/* Category */}
  <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
    Outdoor Sports
  </h3>

  {/* Content */}
  <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed">
    <div className="
      inline-flex 
      items-center 
      gap-1.5 
      px-2.5 py-1.5
      bg-green-600/80 
      text-white 
      rounded 
      text-xs sm:text-sm
      font-bold 
      uppercase 
      tracking-wide 
      border border-green-900/50
    ">
      <AlertTriangle size={12} />
      Online Only
    </div>  

              {/* 🔽 UPDATED TEXT + BUTTON */}
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <CheckCircle className="text-[#D2B057]" size={20} /> Participation Guidelines
          </h3> 
              <p>
                Registration is conducted <span className="font-bold text-white">Online through Google Form</span>.
                Please download and print the{" "}
                <span className="font-semibold text-white">Registration Form</span> and{" "}
                <span className="font-semibold text-white">Undertaking Form</span>, fill them
                properly, and you have to submit the hard copies to{" "}the respective Sports Coordinator on the day of event.
              </p>
              <h1> Only COLLEGE/UNIVERSITY Students can participate (Diploma/UG/PG/PHD)</h1>

              <button
                onClick={handleDownloadOutdoorForms}
                className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D2B057] text-black text-sm font-semibold uppercase tracking-wide hover:bg-[#c3a04e] transition-all shadow-md shadow-[#D2B057]/40"
              >
                <FileText size={16} />
                Download Registration & Undertaking Forms
              </button>
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            Participation Fees: 300/- per player
          </h3>
            <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <ArrowBigRightDash className="text-[#D2B057]" size={20} /> Outdoor Sports
            </h4>
            <ul className="list-disc list-inside pl-2 text-gray-300">
              <li>Tennis Cricket</li>
              <li>Football</li>
              <li>Volleyball</li>
              <li>Handball</li>
              <li>Kabaddi</li>
              <li>Kho - Kho</li>
              <li>Shot Put</li>
              <li>Discus Throw</li>
              <li>Javelin Throw</li>
              </ul>
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Info className="text-[#D2B057]" size={20} /> Deadline: Till 5th February 2026
            </h4>
              {/* Submission details remain same
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 mt-4 space-y-3">
                <p className="font-bold text-white text-xs uppercase mb-1 flex items-center gap-2">
                  <Info size={14} className="text-[#D2B057]" /> Submission Details
                </p>
                <div className="flex items-center gap-3 text-gray-300">
                  <Calendar size={18} className="text-gray-500
                  <span>21st - 24th Dec 2025</span>
                </div>
                <div className="flex items-center gap-3 text-gray-300">
                  <MapPin size={18} className="text-gray-500" />
                  <span>Workshop, A Block</span>
                </div>
              </div> */}
            </div>
          </div>

          {/* Card 2 – Indoor Sports
          <div className="bg-gray-900 border border-gray-800 hover:border-[#D2B057]/60 p-6 rounded-2xl transition-all group">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-[#D2B057]/10 rounded-lg text-[#D2B057] group-hover:bg-[#D2B057] group-hover:text-black transition-colors">
                <ExternalLink size={24} />
              </div>
              <h3 className="text-xl font-bold text-white">Indoor Sports</h3>
            </div>
            <div className="space-y-4 text-gray-300 text-sm leading-relaxed">
             <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-green-600/80 text-white rounded text-xs font-bold uppercase tracking-wide border border-green-900/50">
                <AlertTriangle size={12} /> Online Only
              </div>
              <p>Registration will be done through <span className="font-bold text-white">Google Form</span>.</p>
            </div>
          </div> */}
        </div>

        {/* Edit Day */}
        <div className="bg-gray-900/50 border border-dashed border-gray-700 rounded-xl p-4 mb-8 flex flex-col sm:flex-row gap-4">
          <div className="p-2 bg-gray-800 rounded-full text-[#D2B057]">
            <Edit3 size={20} />
          </div>
          <div>
            <h4 className="text-white font-bold">Correct/Update</h4>
            <p className="text-sm text-gray-400">For any corrections/updates contact your respective Sports Coordinator.</p>
          </div>
        </div>

        {/* Guidelines */}
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 md:p-8 shadow-2xl">
           <button
                          onClick={commonRule}
                          className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#D2B057] text-black text-sm font-semibold uppercase tracking-wide hover:bg-[#c3a04e] transition-all shadow-md shadow-[#D2B057]/40"
                        >
                          <FileText size={16} />
                          Download Common Rules
                        </button>
{/* 
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <FileText className="text-[#D2B057]" size={20} /> Participation Guidelines
          </h3> 

           <ul className="space-y-2 mb-8 text-gray-300 text-sm border-l-2 border-gray-700 pl-4">
            <li>All students are encouraged to participate.</li>
            <li>Submit correct details for all participants.</li>
            <li>Maintain discipline and sportsmanship.</li>
            <li className="text-[#D2B057]/80 italic flex items-center gap-2">
              <AlertTriangle size={14} />
              Outdoor forms must be submitted physically to Workshop A Block.
            </li>
          </ul> */}

          {/* Contacts Section */}
          <div className="bg-gray-800/50 p-4 rounded-lg border border-[#D2B057]/40 mb-8">
            <p className="font-bold text-[#D2B057] uppercase text-sm mb-3">
              For Any Issues or Clarifications
            </p>

            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <span className="font-semibold text-white">Kunj Bhatt</span> (Sports Head) –{" "}
                <a href="tel:9054953014" className="text-[#D2B057] hover:underline">
                  9054953014
                </a>
              </li>
              <li>
                <span className="font-semibold text-white">Naman Shah</span> (Sports Co-head) –{" "}
                <a href="tel:9510238017" className="text-[#D2B057] hover:underline">
                  9510238017
                </a>
              </li>
              <li>
                <span className="font-semibold text-white">Khushi Singh</span> (Sports Co-head) –{" "}
                <a href="tel:8460727808" className="text-[#D2B057] hover:underline">
                  8460727808
                </a>
              </li>
              <li>
                <span className="font-semibold text-white">Karm Barot</span> (Sports Co-head) –{" "}
                <a href="tel:7016663711" className="text-[#D2B057] hover:underline">
                  7016663711
                </a>
              </li>
            </ul>
          </div>

          {/* Agreement + Register Button */}
          <div className="border-t border-gray-800 pt-6">
            <label className="flex items-start gap-3 cursor-pointer group mb-6 select-none">
              <div className="relative flex items-center mt-1">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  checked={isAgreed}
                  onChange={(e) => setIsAgreed(e.target.checked)}
                />
                <div className="w-5 h-5 border-2 border-gray-600 rounded peer-checked:bg-[#D2B057] peer-checked:border-[#D2B057] transition-all"></div>
                <CheckSquare
                  className="w-3 h-3 text-black absolute left-1 top-1 opacity-0 peer-checked:opacity-100"
                />
              </div>
              <span className="text-sm text-gray-400 group-hover:text-white transition-colors">
                I agree to the{" "}
                <span className="text-white underline decoration-[#D2B057]">Terms & Conditions</span>.
              </span>
            </label>

            <button
              onClick={handleFinalRegisterClick}
              disabled={!isAgreed}
              className={`w-full py-4 rounded-xl font-bold text-lg uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300 ${
                isAgreed
                  ? 'bg-[#D2B057] hover:bg-[#c3a04e] text-black shadow-lg shadow-[#D2B057]/40 transform hover:-translate-y-1'
                  : 'bg-gray-800 text-gray-600 cursor-not-allowed'
              }`}
            >
              Proceed to Registration <ExternalLink size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationView2;
