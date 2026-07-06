import { useState, useEffect } from 'react';
import { Clock, Calendar, Heart, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FriendshipTimerProps {
  startDateStr: string;
  onUpdateStartDate: (newDate: string) => void;
}

export default function FriendshipTimer({ startDateStr, onUpdateStartDate }: FriendshipTimerProps) {
  const [timeDiff, setTimeDiff] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalDays: 0,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editDate, setEditDate] = useState(startDateStr);

  useEffect(() => {
    const calculateTime = () => {
      const start = new Date(startDateStr);
      const now = new Date();
      
      let diffMs = now.getTime() - start.getTime();
      if (diffMs < 0) diffMs = 0; // Guard against future dates

      // Approximate calculations for display
      const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      
      let years = now.getFullYear() - start.getFullYear();
      let months = now.getMonth() - start.getMonth();
      let days = now.getDate() - start.getDate();
      
      if (days < 0) {
        months -= 1;
        // Get days in previous month
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
      }
      
      if (months < 0) {
        years -= 1;
        months += 12;
      }

      const hours = now.getHours() - start.getHours();
      const minutes = now.getMinutes() - start.getMinutes();
      const seconds = now.getSeconds() - start.getSeconds();

      // Normalize negative values for finer units
      let normHours = hours;
      let normMinutes = minutes;
      let normSeconds = seconds;

      if (normSeconds < 0) {
        normSeconds += 60;
        normMinutes -= 1;
      }
      if (normMinutes < 0) {
        normMinutes += 60;
        normHours -= 1;
      }
      if (normHours < 0) {
        normHours += 24;
      }

      setTimeDiff({
        years: Math.max(0, years),
        months: Math.max(0, months),
        days: Math.max(0, days),
        hours: Math.max(0, normHours),
        minutes: Math.max(0, normMinutes),
        seconds: Math.max(0, normSeconds),
        totalDays,
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [startDateStr]);

  const handleSave = () => {
    if (new Date(editDate).toString() !== 'Invalid Date') {
      onUpdateStartDate(editDate);
      setIsEditing(false);
    }
  };

  const timeUnits = [
    { label: 'Years', value: timeDiff.years, color: 'text-amber-300 bg-white/5 border border-white/10' },
    { label: 'Months', value: timeDiff.months, color: 'text-rose-300 bg-white/5 border border-white/10' },
    { label: 'Days', value: timeDiff.days, color: 'text-pink-300 bg-white/5 border border-white/10' },
    { label: 'Hours', value: timeDiff.hours, color: 'text-indigo-300 bg-white/5 border border-white/10' },
    { label: 'Min', value: timeDiff.minutes, color: 'text-sky-300 bg-white/5 border border-white/10' },
    { label: 'Sec', value: timeDiff.seconds, color: 'text-emerald-300 bg-white/5 border border-white/10' },
  ];

  return (
    <div id="friendship-clock-container" className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-6 md:p-8 shadow-2xl scrapbook-grid relative overflow-hidden max-w-4xl mx-auto my-6">
      {/* Decorative sticky tape at top */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 w-28 h-6 bg-pink-500/20 border-b border-dashed border-white/20 z-10" />

      {/* Floating Sparkles */}
      <div className="absolute top-4 right-4 text-pink-400/80 animate-pulse">
        <Sparkles size={24} />
      </div>

      <div className="flex flex-col md:flex-row md:items-center gap-8">
        <div className="flex-1 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold tracking-wider uppercase text-white/80">
            <Clock size={14} className="text-pink-400 animate-spin-slow" />
            <span>Ticking Since Day One</span>
          </div>

          <h2 className="font-serif text-3xl md:text-4xl font-black text-white/95 tracking-tight leading-none">
            The Homie Lock-in Clock ⏳✨
          </h2>

          <p className="text-white/70 leading-relaxed font-sans text-sm md:text-base">
            Listen, we locked in back in <span className="underline decoration-wavy decoration-pink-400 font-bold text-pink-300 font-serif">2021</span>, and we ain't looked back since. 
            From late-night plotting, staying ten toes down, and holding the block down through all the crazy storms, 
            you've been my absolute ride or die. Here is exactly how long we been runnin' it together:
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-semibold text-white/60">
            <span className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-md border border-white/10">
              <Calendar size={13} className="text-white/40" />
              Met: {new Date(startDateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <span className="flex items-center gap-1.5 bg-pink-500/20 text-pink-200 px-2.5 py-1 rounded-md border border-pink-500/30">
              <Heart size={13} className="fill-pink-500 text-pink-500" />
              {timeDiff.totalDays.toLocaleString()} Days of Unconditional Hype
            </span>

            <button
              onClick={() => {
                setEditDate(startDateStr);
                setIsEditing(!isEditing);
              }}
              className="text-white/60 hover:text-pink-400 underline cursor-pointer transition-colors"
            >
              {isEditing ? "Never mind" : "Adjust Day One Date"}
            </button>
          </div>

          <AnimatePresence>
            {isEditing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 space-y-3"
              >
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-white/80">When did we actually meet in 2021?</label>
                  <div className="flex gap-2">
                    <input
                      type="date"
                      value={editDate}
                      onChange={(e) => setEditDate(e.target.value)}
                      min="2021-01-01"
                      max="2021-12-31"
                      className="bg-white/10 border border-white/20 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 flex-1"
                    />
                    <button
                      onClick={handleSave}
                      className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors"
                    >
                      Lock It In 🔒
                    </button>
                  </div>
                  <span className="text-[11px] text-white/40">Enter any date in 2021 to represent your beginning!</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* The Grid of Ticking Units */}
        <div className="w-full md:w-auto grid grid-cols-3 gap-3 md:min-w-[320px]">
          {timeUnits.map((unit) => (
            <motion.div
              key={unit.label}
              layout
              className={`${unit.color} rounded-2xl p-3 text-center flex flex-col justify-center shadow-lg transition-transform hover:scale-105`}
            >
              <div className="font-serif text-2xl md:text-3xl font-black tracking-tight tabular-nums leading-none">
                {unit.value}
              </div>
              <div className="text-[10px] md:text-xs font-bold uppercase tracking-wider mt-1 opacity-75">
                {unit.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
