import { useState, useEffect } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownTimerProps {
  targetDate: string; 
  className?: string;       // For the container (gap, flex direction)
  numberClassName?: string; // For the number size (e.g., text-[48px])
  labelClassName?: string;  // For the label size/spacing (e.g., text-[18px] mt-6)
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ 
  targetDate, 
  className = "",
  // Default values matching your original design
  numberClassName = "text-[48px]", 
  labelClassName = "text-[18px] mt-6"
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const target = new Date(targetDate).getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className={`flex ${className}`}>
      <TimeUnit value={timeLeft.days} label="DAYS" numClass={numberClassName} lblClass={labelClassName} />
      <TimeUnit value={timeLeft.hours} label="HOURS" numClass={numberClassName} lblClass={labelClassName} />
      <TimeUnit value={timeLeft.minutes} label="MINUTES" numClass={numberClassName} lblClass={labelClassName} />
      <TimeUnit value={timeLeft.seconds} label="SECONDS" numClass={numberClassName} lblClass={labelClassName} />
    </div>
  );
};

// Internal Helper
const TimeUnit = ({ value, label, numClass, lblClass }: { value: number, label: string, numClass: string, lblClass: string }) => (
  <div className="flex flex-col items-center group font-rothefight">
    <span className={`leading-none text-white group-hover:text-[#46ffda] transition-colors ${numClass}`}>
      {String(value).padStart(2, '0')}
    </span>
    <span className={`tracking-[3px] text-white/60 font-rothefight uppercase ${lblClass}`}>
      {label}
    </span>
  </div>
);

export default CountdownTimer;