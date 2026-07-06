import { useState, useEffect } from 'react';
import { Pin, Plus, Trash2, Check, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StickyNote {
  id: string;
  content: string;
  author: string;
  color: 'yellow' | 'pink' | 'blue' | 'green' | 'purple';
  sticker: string;
  rotation: number;
}

export default function StickyNoteBoard() {
  const [notes, setNotes] = useState<StickyNote[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newContent, setNewContent] = useState('');
  const [newAuthor, setNewAuthor] = useState('Homie');
  const [newColor, setNewColor] = useState<'yellow' | 'pink' | 'blue' | 'green' | 'purple'>('yellow');
  const [newSticker, setNewSticker] = useState('🧁');

  const colorClasses = {
    yellow: 'bg-amber-500/20 border border-amber-500/30 text-amber-100 shadow-lg backdrop-blur-lg',
    pink: 'bg-rose-500/20 border border-rose-500/30 text-rose-100 shadow-lg backdrop-blur-lg',
    blue: 'bg-sky-500/20 border border-sky-500/30 text-sky-100 shadow-lg backdrop-blur-lg',
    green: 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-100 shadow-lg backdrop-blur-lg',
    purple: 'bg-purple-500/20 border border-purple-500/30 text-purple-100 shadow-lg backdrop-blur-lg',
  };

  const defaultNotes: StickyNote[] = [
    {
      id: 'default-1',
      content: 'Bro, did we ever pay that ridiculous parking ticket from downtown? Just remembered and got stressed out again! 😂😭',
      author: 'Homie',
      color: 'yellow',
      sticker: '🚗',
      rotation: -3,
    },
    {
      id: 'default-2',
      content: 'Just a quick reminder: You are THAT beast. Stay ten toes down and keep showing them how it\'s done. Respect!',
      author: 'Birthday Bro',
      color: 'pink',
      sticker: '👑',
      rotation: 2,
    },
    {
      id: 'default-3',
      content: 'Remember when we tried to make that fancy TikTok pasta and completely burnt the garlic? The house smelled for THREE DAYS! 😭💀',
      author: 'Homie',
      color: 'green',
      sticker: '🍝',
      rotation: -1,
    },
    {
      id: 'default-4',
      content: 'We need to plan our next road trip ASAP. No excuses. I need some good vibes, some music, and you laughin\' at my terrible jokes.',
      author: 'Birthday Bro',
      color: 'blue',
      sticker: '✈️',
      rotation: 4,
    }
  ];

  useEffect(() => {
    const saved = localStorage.getItem('bestie_sticky_notes');
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch (e) {
        setNotes(defaultNotes);
      }
    } else {
      setNotes(defaultNotes);
    }
  }, []);

  const saveNotes = (updated: StickyNote[]) => {
    setNotes(updated);
    localStorage.setItem('bestie_sticky_notes', JSON.stringify(updated));
  };

  const handleAddNote = () => {
    if (!newContent.trim()) return;

    const newNote: StickyNote = {
      id: Date.now().toString(),
      content: newContent.trim(),
      author: newAuthor.trim() || 'Anonymous',
      color: newColor,
      sticker: newSticker,
      rotation: Math.floor(Math.random() * 8) - 4, // random rotation -4 to 4
    };

    const updated = [newNote, ...notes];
    saveNotes(updated);
    
    // Reset form
    setNewContent('');
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    const updated = notes.filter((n) => n.id !== id);
    saveNotes(updated);
  };

  const emojis = ['🎂', '🧁', '💖', '👑', '🍝', '✈️', '🚗', '☕', '🐱', '🦄', '🎉', '🔒'];

  return (
    <div id="sticky-note-board" className="max-w-4xl mx-auto my-8 bg-white/5 backdrop-blur-xl border border-white/10 text-white rounded-[2.5rem] p-6 md:p-8 shadow-2xl relative overflow-hidden">
      {/* Decorative pin board styling */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 relative z-10">
        <div>
          <h2 className="font-serif text-2xl md:text-3xl font-black text-white flex items-center gap-2">
            The Digital Corkboard 📌💬
          </h2>
          <p className="text-xs text-white/60 mt-1 font-sans">
            Drop a little sticky note of love, a reminder, or a secret inside joke.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs px-4 py-2.5 rounded-full flex items-center gap-1.5 cursor-pointer transition-colors shadow-lg self-start sm:self-center"
        >
          {isAdding ? <X size={14} /> : <Plus size={14} />}
          <span>{isAdding ? "Never mind" : "Pin a New Note"}</span>
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white/10 backdrop-blur-md border border-white/15 p-5 mb-6 shadow-2xl rounded-3xl space-y-4 relative z-10 text-white"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/80">Write your message (keep it real, bro):</label>
                  <textarea
                    value={newContent}
                    onChange={(e) => setNewContent(e.target.value)}
                    placeholder="E.g. Remember to stay focused and keep grinding today!..."
                    rows={3}
                    maxLength={200}
                    className="w-full bg-white/5 border border-white/20 text-white placeholder-white/30 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-pink-500 focus:outline-none resize-none"
                  />
                  <div className="text-right text-[10px] text-white/40">
                    {newContent.length}/200 chars
                  </div>
                </div>
              </div>

              <div className="space-y-3 flex flex-col justify-between">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-white/80">Who's signing this?</label>
                  <input
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="Your Name / Nickname"
                    className="w-full bg-white/5 border border-white/20 text-white rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-bold text-white/80 block">Pick a paper color:</span>
                  <div className="flex gap-2">
                    {(['yellow', 'pink', 'blue', 'green', 'purple'] as const).map((color) => (
                      <button
                        key={color}
                        onClick={() => setNewColor(color)}
                        className={`w-6 h-6 rounded-full border border-white/30 shadow-xs cursor-pointer ${
                          color === 'yellow' ? 'bg-amber-500/40' :
                          color === 'pink' ? 'bg-rose-500/40' :
                          color === 'blue' ? 'bg-sky-500/40' :
                          color === 'green' ? 'bg-emerald-500/40' : 'bg-purple-500/40'
                        } ${newColor === color ? 'ring-2 ring-pink-500 scale-110' : ''}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-bold text-white/80 block">Pick a sticker emoji:</span>
                  <div className="flex gap-1.5 flex-wrap">
                    {emojis.map((em) => (
                      <button
                        key={em}
                        onClick={() => setNewSticker(em)}
                        className={`text-base p-1 rounded hover:bg-white/10 cursor-pointer ${
                          newSticker === em ? 'bg-pink-500/30 scale-110 font-bold' : ''
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/10">
              <button
                onClick={() => setIsAdding(false)}
                className="px-4 py-2 border border-white/20 text-white hover:bg-white/10 text-xs font-semibold rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleAddNote}
                className="bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs px-5 py-2 rounded-lg flex items-center gap-1 cursor-pointer shadow-lg"
              >
                <Pin size={12} />
                <span>Stick It On! 📌</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid displaying the Sticky Notes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
        <AnimatePresence>
          {notes.map((note) => (
            <motion.div
              key={note.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.03, zIndex: 10 }}
              style={{ rotate: `${note.rotation}deg` }}
              className={`p-4 pt-6 rounded-3xl border shadow-2xl flex flex-col justify-between min-h-[160px] relative transition-transform group/note ${colorClasses[note.color]}`}
            >
              {/* Virtual Red Pin on Top */}
              <div className="absolute top-1.5 left-1/2 transform -translate-x-1/2 -translate-y-1 z-20">
                <div className="w-3 h-3 bg-red-600 rounded-full border border-red-700 shadow-sm relative">
                  <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-white/60 rounded-full" />
                </div>
              </div>

              {/* Top Row with Sticker */}
              <div className="flex justify-between items-start">
                <span className="text-xl" role="img" aria-label="sticker">
                  {note.sticker}
                </span>
                <button
                  onClick={() => handleDelete(note.id)}
                  className="opacity-0 group-hover/note:opacity-100 text-white/40 hover:text-red-400 p-0.5 rounded cursor-pointer transition-opacity"
                  title="Remove note"
                >
                  <Trash2 size={12} />
                </button>
              </div>

              {/* Note Message */}
              <p className="font-handwritten text-lg leading-snug my-2 flex-1">
                {note.content}
              </p>

              {/* Signed Author */}
              <div className="text-right text-[10px] font-sans font-bold uppercase tracking-wider opacity-60">
                — {note.author}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {notes.length === 0 && (
        <div className="text-center py-12 text-white/40 font-sans">
          <Sparkles className="mx-auto text-pink-400 mb-2" size={32} />
          <p className="text-sm font-semibold text-white/80">The corkboard is currently empty, bro!</p>
          <p className="text-xs">Click "Pin a New Note" up top to add the first memory stick!</p>
        </div>
      )}
    </div>
  );
}
