import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Plus, 
  Search, 
  Sparkles, 
  Music, 
  Volume2, 
  VolumeX, 
  Radio, 
  Share2, 
  Camera,
  Gift,
  Award
} from 'lucide-react';
import { Memory } from './types';
import FriendshipTimer from './components/FriendshipTimer';
import PolaroidCard from './components/PolaroidCard';
import BestieHype from './components/BestieHype';
import StickyNoteBoard from './components/StickyNoteBoard';
import AddMemoryModal from './components/AddMemoryModal';

const INITIAL_MEMORIES: Memory[] = [
  {
    id: 'mem-1',
    title: 'The Day We Locked In 🔒',
    description: 'Summer 2021. Bro, I knew we was gonna be tight the second you walked in laughin\' with that crazy energy. We was supposed to be doin\' work, but ended up talking for three hours straight about literally everything. We just clicked like we\'ve been knowing each other in another life. Day-one brother for real.',
    imageUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=600',
    date: 'July 12, 2021',
    tags: ['How We Met', 'Locked In', 'Day One'],
    sticker: 'sparkles',
    tapeColor: 'beige',
    rotation: -2,
    createdBy: 'bestie',
    createdAt: Date.now() - 10000
  },
  {
    id: 'mem-2',
    title: 'Late Night Vent Sessions ☕',
    description: 'Remember when we sat in the car for 4 hours outside your house, just dissecting life, plotting moves, and sipping on cold drinks? We solved all the world\'s problems that night, bro. You always give it to me straight, no chaser, but with real respect. I appreciate you more than you know.',
    imageUrl: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=600',
    date: 'October 24, 2022',
    tags: ['Real Talk', 'Car Confessions', 'No Cap'],
    sticker: 'heart',
    tapeColor: 'pink',
    rotation: 3,
    createdBy: 'bestie',
    createdAt: Date.now() - 9000
  },
  {
    id: 'mem-3',
    title: 'We Was Out Here Wildin\' 💃🏽',
    description: 'Look, we was runnin\' the spot this night! The outfits was on point, the line was held down, and we had the whole spot laughin\'. Every single time we step out together, it\'s an automatic movie. Nobody can match your vibe or your steps, bro!',
    imageUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600',
    date: 'December 15, 2023',
    tags: ['Main Characters', 'On Point', 'Movie Vibe'],
    sticker: 'crown',
    tapeColor: 'blue',
    rotation: -1,
    createdBy: 'bestie',
    createdAt: Date.now() - 8000
  },
  {
    id: 'mem-4',
    title: 'Your Biggest Fan (Period!) 📣',
    description: 'When I won, you was screaming louder than me. When you won, I was yellin\' like a proud brother. That\'s just how we do. You never let me forget who I am when life tries to play me. Best hype man in the game!',
    imageUrl: 'https://images.unsplash.com/photo-1543807535-eceef0bc6599?auto=format&fit=crop&q=80&w=600',
    date: 'Ongoing & Forever',
    tags: ['Hype King', 'Brotherhood', 'Hold It Down'],
    sticker: 'flower',
    tapeColor: 'pink',
    rotation: 2,
    createdBy: 'bestie',
    createdAt: Date.now() - 7000
  }
];

export default function App() {
  const [memories, setMemories] = useState<Memory[]>([]);
  const [startDate, setStartDate] = useState('2021-07-12');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [showToast, setShowToast] = useState(false);
  
  // Audio state
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [activeTrack, setActiveTrack] = useState('Midnight Chords');
  const [audioNodes, setAudioNodes] = useState<{ ctx: AudioContext; interval: number } | null>(null);

  useEffect(() => {
    // Load memories and start date
    const savedMemories = localStorage.getItem('bestie_scrapbook_memories');
    const savedStartDate = localStorage.getItem('bestie_friendship_start_date');

    if (savedMemories) {
      try {
        setMemories(JSON.parse(savedMemories));
      } catch (e) {
        setMemories(INITIAL_MEMORIES);
      }
    } else {
      setMemories(INITIAL_MEMORIES);
    }

    if (savedStartDate) {
      setStartDate(savedStartDate);
    }
  }, []);

  const handleUpdateStartDate = (newDate: string) => {
    setStartDate(newDate);
    localStorage.setItem('bestie_friendship_start_date', newDate);
  };

  const handleUpdateMemory = (updated: Memory) => {
    const updatedList = memories.map((m) => (m.id === updated.id ? updated : m));
    setMemories(updatedList);
    localStorage.setItem('bestie_scrapbook_memories', JSON.stringify(updatedList));
  };

  const handleDeleteMemory = (id: string) => {
    const updatedList = memories.filter((m) => m.id !== id);
    setMemories(updatedList);
    localStorage.setItem('bestie_scrapbook_memories', JSON.stringify(updatedList));
  };

  const handleAddMemory = (newMem: Omit<Memory, 'id' | 'createdAt' | 'rotation'>) => {
    const fullMemory: Memory = {
      ...newMem,
      id: `mem-${Date.now()}`,
      createdAt: Date.now(),
      rotation: Math.floor(Math.random() * 8) - 4, // angle between -4 and 3
    };

    const updatedList = [fullMemory, ...memories];
    setMemories(updatedList);
    localStorage.setItem('bestie_scrapbook_memories', JSON.stringify(updatedList));
  };

  // Synthesize soft, beautiful ambient lo-fi music directly using Web Audio API
  const startRadio = () => {
    if (isAudioPlaying) {
      // Stop current sound loops
      if (audioNodes) {
        window.clearInterval(audioNodes.interval);
        audioNodes.ctx.close();
        setAudioNodes(null);
      }
      setIsAudioPlaying(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      setIsAudioPlaying(true);

      // Play soft, soulful lo-fi chords in loops
      const playChords = () => {
        const chords = [
          [261.63, 329.63, 392.00, 493.88], // Cmaj7 (cozy warmth)
          [349.23, 440.00, 523.25, 587.33], // Fmaj7 (dreamy nostalgia)
          [293.66, 349.23, 440.00, 493.88], // Dm7
          [329.63, 392.00, 493.88, 587.33], // Em7
        ];
        
        // Pick random chord
        const chord = chords[Math.floor(Math.random() * chords.length)];
        const now = ctx.currentTime;

        chord.forEach((freq, index) => {
          const osc = ctx.createOscillator();
          const gainNode = ctx.createGain();

          osc.type = 'sine';
          // Slightly detune to give cozy analog warm lo-fi tape quality
          osc.frequency.setValueAtTime(freq + (Math.random() * 2 - 1), now);

          // Soft slow attack & release to simulate lo-fi bells
          gainNode.gain.setValueAtTime(0.001, now);
          gainNode.gain.exponentialRampToValueAtTime(0.04, now + 0.1 + index * 0.15);
          gainNode.gain.exponentialRampToValueAtTime(0.001, now + 2.5 + index * 0.15);

          osc.connect(gainNode);
          gainNode.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 3.5);
        });
      };

      playChords();
      const intervalId = window.setInterval(playChords, 4000);
      setAudioNodes({ ctx, interval: intervalId });
    } catch (e) {
      console.error(e);
    }
  };

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      if (audioNodes) {
        window.clearInterval(audioNodes.interval);
        audioNodes.ctx.close();
      }
    };
  }, [audioNodes]);

  const filteredMemories = memories.filter((mem) => {
    const text = (mem.title + ' ' + mem.description + ' ' + mem.tags.join(' ')).toLowerCase();
    return text.includes(searchTerm.toLowerCase());
  });

  const triggerCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4500);
  };

  return (
    <div className="min-h-screen pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative top ribbon */}
      <div className="h-1.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 w-full fixed top-0 left-0 z-40" />

      {/* Floating glowing orbs to enrich the cosmic frosted glass aesthetic */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-5 w-80 h-80 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-20 left-[20%] w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Hero Header Section */}
      <header className="max-w-4xl mx-auto pt-14 pb-8 text-center relative">
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-pink-300 shadow-lg mb-4 backdrop-blur-md">
          <Heart size={14} className="fill-pink-500 text-pink-500 animate-pulse" />
          <span>To My Dearest Brother & Ride-or-Die Homie</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-none mb-4">
          Lockin' In Our <br className="sm:hidden" />
          <span className="relative inline-block px-1">
            <span className="relative z-10 bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Memories Together
            </span>
            <svg className="absolute bottom-0 left-0 w-full h-3 text-pink-500/20 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-white/80 font-sans text-sm sm:text-base leading-relaxed mb-6">
          Bro, look at us! We been locked in since 2021, and we ain't looked back once. I created this digital memory box so we never forget where we came from, what we stood on, and all the real, wild things we did. 
          <span className="block mt-2 font-bold text-pink-300">👇 Tap any photo frame to upload our real pictures and complete the scrapbook, bro!</span>
        </p>

        {/* Action controls panel */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setIsAdding(true)}
            className="bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-pink-500/25 transition-all active:scale-95"
          >
            <Plus size={16} className="stroke-[3]" />
            <span>Add a Scrapbook Page</span>
          </button>

          <button
            onClick={triggerCopyLink}
            className="bg-white/5 hover:bg-white/10 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-full border border-white/10 flex items-center gap-2 cursor-pointer transition-colors active:scale-95 backdrop-blur-md"
            title="Copy URL to send"
          >
            <Share2 size={15} />
            <span>Share Album Link</span>
          </button>

          {/* Immersive Lo-fi Bestie Radio */}
          <button
            onClick={startRadio}
            className={`font-bold text-xs sm:text-sm px-5 py-3 rounded-full border flex items-center gap-2 cursor-pointer transition-all active:scale-95 backdrop-blur-md ${
              isAudioPlaying 
                ? 'bg-pink-500/20 border-pink-500 text-pink-300 animate-pulse font-bold'
                : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
            }`}
          >
            <Radio size={15} className={isAudioPlaying ? 'animate-spin-slow text-pink-400' : ''} />
            <span>{isAudioPlaying ? 'Playing Homie Radio 📻' : 'Play Lo-fi Chill Chords'}</span>
          </button>
        </div>
      </header>

      {/* Main Friendship Timer */}
      <section className="max-w-4xl mx-auto">
        <FriendshipTimer startDateStr={startDate} onUpdateStartDate={handleUpdateStartDate} />
      </section>

      {/* Bestie Hype Generator */}
      <section className="max-w-4xl mx-auto">
        <BestieHype />
      </section>

      {/* Interactive Photo Scrapbook Board */}
      <main className="max-w-5xl mx-auto my-12">
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-6 md:p-8 shadow-2xl relative overflow-hidden">
          {/* Header & Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/10">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl font-black text-white flex items-center gap-2">
                Our Polaroid Snapshots 📸
              </h2>
              <p className="text-xs text-white/60 mt-1 font-sans">
                These are our milestones. Tap any picture to swap it with one of your actual photos!
              </p>
            </div>

            {/* Search Box */}
            <div className="relative max-w-sm w-full">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-white/40">
                <Search size={15} />
              </span>
              <input
                type="text"
                placeholder="Search memories (e.g. 'slay', 'tea', '2021')..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/15 text-white placeholder-white/30 rounded-full text-xs font-medium focus:ring-2 focus:ring-pink-500 focus:outline-none backdrop-blur-md"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/80 text-xs font-bold"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Polaroid Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 justify-center">
            {filteredMemories.map((memory) => (
              <PolaroidCard
                key={memory.id}
                memory={memory}
                onUpdateMemory={handleUpdateMemory}
                onDeleteMemory={handleDeleteMemory}
              />
            ))}

            {/* Empty Polaroid Card Trigger */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              onClick={() => setIsAdding(true)}
              className="border-2 border-dashed border-white/20 rounded-3xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/5 hover:border-pink-400/60 transition-all min-h-[360px] max-w-[340px] w-full mx-auto backdrop-blur-md"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-pink-500/20 mb-4 transition-colors">
                <Plus size={32} className="text-white/60 stroke-[3]" />
              </div>
              <h4 className="font-serif text-lg font-bold text-white mb-1">
                Pin Another Page 📌
              </h4>
              <p className="text-xs text-white/50 leading-relaxed font-sans max-w-[200px]">
                Got another memory we made, bro? Tap here to add a brand new Polaroid page!
              </p>
            </motion.div>
          </div>

          {filteredMemories.length === 0 && searchTerm && (
            <div className="text-center py-12 text-white/40 font-sans">
              <p className="text-sm font-semibold">No memories match "{searchTerm}"</p>
              <p className="text-xs">Try searching for other words, or clear the search!</p>
            </div>
          )}
        </div>
      </main>

      {/* Sticky Note Bulletin Board */}
      <section className="max-w-4xl mx-auto">
        <StickyNoteBoard />
      </section>

      {/* Interactive Birthday Wishes overlay floating widget */}
      <div className="max-w-md mx-auto my-6 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-indigo-500/20 backdrop-blur-xl border border-white/15 rounded-3xl p-6 text-white text-center shadow-2xl relative overflow-hidden">
        {/* Confetti floats */}
        <div className="absolute top-2 left-2 text-xl opacity-30 select-none">🎈</div>
        <div className="absolute bottom-2 right-4 text-xl opacity-30 select-none">🎉</div>
        <div className="absolute top-4 right-6 text-xl opacity-30 select-none">🎂</div>

        <h3 className="font-serif text-xl font-black mb-2 flex items-center justify-center gap-1.5">
          <Gift size={20} className="text-pink-300 animate-bounce" />
          Happy Birthday, Bro! 🎂🔒
        </h3>
        <p className="text-xs leading-relaxed opacity-90 max-w-sm mx-auto font-sans mb-3 text-white/80">
          You are a real one, a true king, and the absolute best brother anyone could ask for. Have the most legendary, peaceful, boss day ever!
        </p>
        <span className="text-[10px] uppercase font-bold tracking-widest text-pink-300 font-mono">
          We locked in forever! 🔒
        </span>
      </div>

      {/* Floating Add Memory Modal */}
      <AnimatePresence>
        {isAdding && (
          <AddMemoryModal
            onClose={() => setIsAdding(false)}
            onAddMemory={handleAddMemory}
          />
        )}
      </AnimatePresence>

      {/* Floating toast notification for modern popup copy confirmation */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-black/90 backdrop-blur-xl border border-white/10 px-5 py-4 rounded-2xl shadow-2xl text-xs font-medium text-white flex items-center gap-3 max-w-sm"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-pulse" />
            <span className="leading-relaxed">Scrapbook link copied! Send it to him to upload actual snapshots! 🎂🔒</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
