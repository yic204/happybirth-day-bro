import React, { useState, useRef } from 'react';
import { X, Camera, Pin, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Memory, TapeColor, StickerType } from '../types';

interface AddMemoryModalProps {
  onClose: () => void;
  onAddMemory: (memory: Omit<Memory, 'id' | 'createdAt' | 'rotation'>) => void;
}

export default function AddMemoryModal({ onClose, onAddMemory }: AddMemoryModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [tags, setTags] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [sticker, setSticker] = useState<StickerType>('heart');
  const [tapeColor, setTapeColor] = useState<TapeColor>('beige');

  const stickerEmojis: Record<StickerType, string> = {
    heart: '💖',
    sparkles: '✨',
    star: '⭐',
    crown: '👑',
    flower: '🌸',
    coffee: '☕',
    gift: '🎁',
    camera: '📸',
  };

  const handleTriggerFile = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setImageUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    onAddMemory({
      title: title.trim(),
      description: description.trim(),
      imageUrl,
      date: date.trim() || 'Today',
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      sticker,
      tapeColor,
      createdBy: 'bestie',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-[#0f0c29]/75 backdrop-blur-md flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] p-6 md:p-8 max-w-lg w-full shadow-2xl relative max-h-[90vh] overflow-y-auto scrapbook-grid text-white"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/40 hover:text-pink-400 p-1 rounded-full hover:bg-white/10 cursor-pointer transition-colors"
        >
          <X size={20} />
        </button>

        <h3 className="font-serif text-2xl font-black text-white/95 tracking-tight mb-1 flex items-center gap-2">
          New Scrapbook Slot 📸✨
        </h3>
        <p className="text-xs text-white/50 mb-6 font-sans">
          Lock in another beautiful milestone of our friendship!
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Photo Select Block */}
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-white/80 self-start mb-2">Memory Photo:</span>
            <div
              onClick={handleTriggerFile}
              className="w-full h-48 bg-black/40 border-2 border-dashed border-white/20 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-white/5 transition-colors relative overflow-hidden group"
            >
              {imageUrl ? (
                <>
                  <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-xs font-bold transition-opacity">
                    <Camera size={20} className="mr-1 text-pink-400" /> Click to swap photo
                  </div>
                </>
              ) : (
                <div className="text-center p-4 text-white/50">
                  <Camera size={36} className="mx-auto stroke-1 text-white/40 mb-2 group-hover:text-pink-400 transition-colors" />
                  <p className="text-xs font-bold text-white/80">Select Image File</p>
                  <p className="text-[10px] text-white/40">Tap to upload your photo, bro!</p>
                </div>
              )}
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </div>

          {/* Form fields */}
          <div className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-white/80">Memory Title:</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="E.g. Road Trip Jam Session 🚗🎸"
                className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-white/80">Date/Season:</label>
                <input
                  type="text"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="E.g. Summer 2023"
                  className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-white/80">Tags (separated by comma):</label>
                <input
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="e.g. Locked in, Roadtrip, No Cap"
                  className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-white/80">The Story (Hold it down):</label>
              <textarea
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write down the memory, bro. Keep it raw and real!..."
                rows={3}
                className="w-full bg-white/10 border border-white/20 text-white rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-pink-500 focus:outline-none resize-none"
              />
            </div>

            {/* Customization row */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              {/* Tape Color Selector */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-white/80 block">Tape Piece:</span>
                <div className="flex gap-2">
                  {(['beige', 'pink', 'blue'] as TapeColor[]).map((col) => (
                    <button
                      type="button"
                      key={col}
                      onClick={() => setTapeColor(col)}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-md border cursor-pointer capitalize transition-all ${
                        col === 'beige' ? 'bg-white/10 text-white border-white/20' :
                        col === 'pink' ? 'bg-pink-500/20 text-pink-200 border-pink-500/30' : 'bg-blue-500/20 text-blue-200 border-blue-500/30'
                      } ${tapeColor === col ? 'ring-2 ring-pink-500 scale-105 shadow-lg' : 'opacity-80'}`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sticker Selector */}
              <div className="space-y-1">
                <span className="text-xs font-bold text-white/80 block">Corner Sticker:</span>
                <div className="flex gap-1.5 flex-wrap">
                  {(['heart', 'sparkles', 'star', 'crown', 'flower', 'gift'] as StickerType[]).map((stick) => (
                    <button
                      type="button"
                      key={stick}
                      onClick={() => setSticker(stick)}
                      className={`text-base p-1 rounded hover:bg-white/10 cursor-pointer transition-transform ${
                        sticker === stick ? 'bg-pink-500/30 scale-115 border border-pink-500/40' : 'opacity-70'
                      }`}
                      title={stick}
                    >
                      {stickerEmojis[stick]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-white/10 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-white/20 text-white/90 rounded-xl hover:bg-white/10 font-semibold text-xs cursor-pointer"
            >
              Never mind
            </button>
            <button
              type="submit"
              className="bg-pink-500 hover:bg-pink-600 text-white font-bold text-xs px-6 py-2 rounded-xl flex items-center gap-1.5 cursor-pointer shadow-lg"
            >
              <Pin size={14} className="stroke-[2.5]" />
              <span>Glue Onto Scrapbook ✨</span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
