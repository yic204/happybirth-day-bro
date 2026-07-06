import { useState } from 'react';
import { Sparkles, Heart, Flame, ShieldAlert, Award, Smile } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HypeQuote {
  category: 'love' | 'hype' | 'realtalk' | 'blessing';
  icon: string;
  headline: string;
  text: string;
}

export default function BestieHype() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'love' | 'hype' | 'realtalk' | 'blessing'>('all');
  const [activeQuoteIdx, setActiveQuoteIdx] = useState<number>(0);

  const hypeQuotes: HypeQuote[] = [
    {
      category: 'love',
      icon: '🤝',
      headline: 'You Are A Real One, Bro. 🔒',
      text: "Listen to me, and listen good. You are a certified boss. Solid, loyal, and got a heart that's pure steel. You step into the room and the whole block shows respect. I thank God every single day for bringing us together back in 2021. You ain't just my friend; you are my brother for life. Keep holdin' it down, bro. I got your back today, tomorrow, and forever."
    },
    {
      category: 'hype',
      icon: '🔥',
      headline: 'Your Hustle Always Slays, Bro! 💼',
      text: "Can we talk about the grind? The focus? The absolute vision? Every single time we step out, it is an automatic movie. You don't just work; you put on an absolute masterclass. Nobody matches your code, your hustle, or your loyalty. You walk like a king because you are. Period!"
    },
    {
      category: 'realtalk',
      icon: '🤝',
      headline: 'We Locked In (No Cap!) 🔒',
      text: "Real talk, we have that rare kind of friendship where we don't even have to say nothing. Just one nod from across the room and we both know exactly what's up. We've seen each other at our highest and our lowest, and we never folded. If the whole world is acting crazy, I know I can call you and you're gonna give it to me straight, with 100% respect. That's real brotherhood."
    },
    {
      category: 'blessing',
      icon: '👑',
      headline: 'A Boss\'s Blessing Over Your Life ✨',
      text: "May this brand new year of your life bring you nothing but endless bags, solid health, fine dining, and absolute success. I'm decreeing that all those big, ambitious goals of yours start opening up like wide open lanes. You deserve every single drop of success because of how much loyalty you show. Happy birthday, brother!"
    },
    {
      category: 'hype',
      icon: '📣',
      headline: 'Your Biggest Hype Man (For Real!) 🗣️',
      text: "If you think I'm ever gonna let you forget who you are, you've got me twisted! I will literally stand on the block with a megaphone reminding you of your greatness. When you win, I'm screaming louder than you. When you have a bad day, I'm pulling up to remind you that you are a beast. You can't be defeated, my boy!"
    },
    {
      category: 'love',
      icon: '🛡️',
      headline: 'I Got Your Back, Always. 🕊️',
      text: "You don't ever have to perform or be perfect around me, bro. You can be tired, you can vent, and you can just breathe. This brotherhood is a safe harbor. I respect you for exactly who you are—flaws, dark humor, crazy business ideas, and all. You're a whole blessing in my life, man."
    },
    {
      category: 'realtalk',
      icon: '🥤',
      headline: 'Dissecting the Game Since 2021 🕶️',
      text: "We been dissecting life, business, dreams, and everything under the sun for years now. I'm convinced we could host a whole podcast and go platinum! There is literally nobody else I can talk to for four hours straight in a parked car and feel like only five minutes passed. That is soul connection, bro."
    },
    {
      category: 'blessing',
      icon: '⚓',
      headline: 'You Are Built for the Storms ⚓',
      text: "I see all the hard work you do, and I'm so proud. Don't let these streets or these jobs stress your mind out. You are built for greatness, but remember to rest too! Your peace is expensive, bro. Don't let nobody get a discount on it. Walk in your authority!"
    }
  ];

  const filteredQuotes = selectedCategory === 'all' 
    ? hypeQuotes 
    : hypeQuotes.filter(q => q.category === selectedCategory);

  // Ensure activeQuoteIdx is within bounds of filtered list
  const currentQuote = filteredQuotes[activeQuoteIdx % filteredQuotes.length] || filteredQuotes[0];

  const handleNext = () => {
    setActiveQuoteIdx((prev) => (prev + 1) % filteredQuotes.length);
  };

  const handlePrev = () => {
    setActiveQuoteIdx((prev) => (prev - 1 + filteredQuotes.length) % filteredQuotes.length);
  };

  const categoryButtons = [
    { id: 'all', label: 'All Hype', icon: <Sparkles size={13} /> },
    { id: 'love', label: 'Brotherly Love', icon: <Heart size={13} /> },
    { id: 'hype', label: 'Ultimate Hype', icon: <Flame size={13} /> },
    { id: 'realtalk', label: 'Real Talk', icon: <Award size={13} /> },
    { id: 'blessing', label: 'Blessings', icon: <Smile size={13} /> },
  ];

  return (
    <div id="bestie-hype-station" className="max-w-4xl mx-auto my-8 bg-white/5 backdrop-blur-xl border border-white/10 text-white rounded-[2.5rem] p-6 md:p-8 shadow-2xl relative overflow-hidden">
      {/* Dynamic background lighting */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-black tracking-tight text-white flex items-center gap-2">
            The Homie Hype Station 🗣️✨
          </h2>
          <p className="text-xs text-white/60 mt-1 font-sans">
            Need a little love or a quick spiritual lift, bro? Click below to load some raw homie energy.
          </p>
        </div>

        {/* Category Pickers */}
        <div className="flex flex-wrap gap-1.5">
          {categoryButtons.map((btn) => (
            <button
              key={btn.id}
              onClick={() => {
                setSelectedCategory(btn.id as any);
                setActiveQuoteIdx(0);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                selectedCategory === btn.id
                  ? 'bg-pink-500 text-white font-black shadow-lg'
                  : 'bg-white/5 text-white/80 border border-white/10 hover:bg-white/10'
              }`}
            >
              {btn.icon}
              <span>{btn.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Quote Screen */}
      <div className="min-h-[220px] flex flex-col justify-between bg-black/35 rounded-3xl border border-white/10 p-6 md:p-8 relative">
        <div className="absolute top-4 left-6 text-5xl opacity-10 font-serif text-pink-400 pointer-events-none select-none">“</div>
        
        <AnimatePresence mode="wait">
          {currentQuote && (
            <motion.div
              key={currentQuote.headline + selectedCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4 z-10"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl" role="img" aria-label="emoji">
                  {currentQuote.icon}
                </span>
                <h3 className="font-serif text-lg md:text-xl font-bold text-pink-300 tracking-tight">
                  {currentQuote.headline}
                </h3>
              </div>

              <p className="text-white/90 font-sans text-sm md:text-base leading-relaxed md:leading-loose">
                {currentQuote.text}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between pt-6 border-t border-white/10 mt-4">
          <span className="text-[10px] uppercase font-bold tracking-widest text-white/40 font-mono">
            Category: {currentQuote?.category} • Card {((activeQuoteIdx) % filteredQuotes.length) + 1} of {filteredQuotes.length}
          </span>

          <div className="flex gap-2">
            <button
              onClick={handlePrev}
              className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-white/80 text-xs font-bold cursor-pointer transition-colors"
            >
              Back
            </button>
            <button
              onClick={handleNext}
              className="px-4 py-1.5 rounded-lg bg-pink-500 hover:bg-pink-600 text-white text-xs font-black cursor-pointer transition-colors shadow-lg"
            >
              Next Blessing ✨
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
