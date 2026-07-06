import React, { useRef, useState } from 'react';
import { Camera, Edit3, Trash2, Check, X, RotateCw, Smile } from 'lucide-react';
import { motion } from 'motion/react';
import { Memory, TapeColor, StickerType } from '../types';

interface PolaroidCardProps {
  memory: Memory;
  onUpdateMemory: (updated: Memory) => void;
  onDeleteMemory: (id: string) => void;
  key?: string | number;
}

export default function PolaroidCard({ memory, onUpdateMemory, onDeleteMemory }: PolaroidCardProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(memory.title);
  const [editDesc, setEditDesc] = useState(memory.description);
  const [editDate, setEditDate] = useState(memory.date);
  const [editTags, setEditTags] = useState(memory.tags.join(', '));
  const [editSticker, setEditSticker] = useState<StickerType>(memory.sticker);
  const [editTapeColor, setEditTapeColor] = useState<TapeColor>(memory.tapeColor);

  // Map sticker to emoji/character for beautiful render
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

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          onUpdateMemory({
            ...memory,
            imageUrl: reader.result,
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveEdit = () => {
    onUpdateMemory({
      ...memory,
      title: editTitle.trim() || 'A Sweet Memory',
      description: editDesc.trim() || 'No words needed for this one, bro.',
      date: editDate.trim() || 'Sometime Beautiful',
      tags: editTags.split(',').map(t => t.trim()).filter(Boolean),
      sticker: editSticker,
      tapeColor: editTapeColor,
    });
    setIsEditing(false);
  };

  const rotateCard = () => {
    // Cycles rotation: -3 -> 0 -> 3 -> -3
    let nextRotation = 0;
    if (memory.rotation === -3) nextRotation = 1;
    else if (memory.rotation === 1) nextRotation = 3;
    else if (memory.rotation === 3) nextRotation = -1;
    else nextRotation = -3;

    onUpdateMemory({
      ...memory,
      rotation: nextRotation,
    });
  };

  // Tape styling mappings
  const tapeColorClass = {
    beige: 'tape-effect',
    pink: 'tape-effect tape-effect-pink',
    blue: 'tape-effect tape-effect-blue',
  };

  return (
    <motion.div
      id={`memory-card-${memory.id}`}
      style={{ rotate: `${memory.rotation}deg` }}
      whileHover={{ scale: 1.02, rotate: `${memory.rotation * 0.5}deg`, zIndex: 20 }}
      className="bg-white/5 backdrop-blur-xl p-4 pb-6 rounded-3xl shadow-2xl border border-white/10 w-full max-w-[340px] mx-auto flex flex-col items-center relative group"
    >
      {/* Tape effect applied via pseudo elements */}
      <div className={`absolute top-0 left-0 w-full h-4 ${tapeColorClass[memory.tapeColor]}`} />

      {/* Interactive Sticker pinned to Polaroid corner */}
      <motion.div
        whileHover={{ scale: 1.2, rotate: 10 }}
        className="absolute -top-3 -right-3 text-3xl cursor-pointer drop-shadow-sm z-20"
        title="Click to rotate card!"
        onClick={rotateCard}
      >
        {stickerEmojis[memory.sticker]}
      </motion.div>

      {/* Polaroid Photo Frame */}
      <div className="relative w-full aspect-square bg-black/40 border-4 border-white/10 overflow-hidden shadow-inner group/photo cursor-pointer mt-3 rounded-2xl" onClick={handleImageClick}>
        {memory.imageUrl ? (
          <img
            src={memory.imageUrl}
            alt={memory.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-transform duration-500 group-hover/photo:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#1a1a1a]/60 text-white/50 p-4 text-center">
            <Camera size={40} className="stroke-1 text-white/40 mb-2 group-hover/photo:text-pink-400 transition-colors" />
            <p className="text-xs font-semibold text-white/60">Empty slot! Put a real pic here, bro! 📸</p>
          </div>
        )}

        {/* Hover Camera overlay */}
        <div className="absolute inset-0 bg-black/55 opacity-0 group-hover/photo:opacity-100 flex flex-col items-center justify-center text-white text-xs font-bold transition-opacity duration-250">
          <Camera size={24} className="mb-1 text-pink-400 animate-bounce" />
          <span>Tap to upload / change photo</span>
        </div>

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
      </div>

      {/* Memory Content */}
      <div className="w-full mt-4 flex-1 flex flex-col justify-between">
        {isEditing ? (
          <div className="space-y-3 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-xs text-white">
            <div className="space-y-1">
              <label className="font-bold text-white/80">What's the memory?</label>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Title"
                className="w-full bg-white/10 border border-white/20 text-white rounded px-2 py-1 focus:ring-1 focus:ring-pink-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-white/80">When did this happen?</label>
              <input
                type="text"
                value={editDate}
                onChange={(e) => setEditDate(e.target.value)}
                placeholder="e.g. August 2021"
                className="w-full bg-white/10 border border-white/20 text-white rounded px-2 py-1 focus:ring-1 focus:ring-pink-500 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-white/80">The tea (story):</label>
              <textarea
                value={editDesc}
                onChange={(e) => setEditDesc(e.target.value)}
                placeholder="Spill details..."
                rows={3}
                className="w-full bg-white/10 border border-white/20 text-white rounded px-2 py-1 focus:ring-1 focus:ring-pink-500 focus:outline-none resize-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-white/80">Tags (comma separated):</label>
              <input
                type="text"
                value={editTags}
                onChange={(e) => setEditTags(e.target.value)}
                placeholder="e.g. Locked in, wildin"
                className="w-full bg-white/10 border border-white/20 text-white rounded px-2 py-1 focus:ring-1 focus:ring-pink-500 focus:outline-none"
              />
            </div>

            {/* Tape Color Selector */}
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-white/80">Tape:</span>
              {(['beige', 'pink', 'blue'] as TapeColor[]).map((col) => (
                <button
                  key={col}
                  onClick={() => setEditTapeColor(col)}
                  className={`w-4 h-4 rounded-full border border-white/30 cursor-pointer ${
                    col === 'beige' ? 'bg-white/20' : col === 'pink' ? 'bg-rose-500/40' : 'bg-blue-500/40'
                  } ${editTapeColor === col ? 'ring-2 ring-pink-500' : ''}`}
                />
              ))}
            </div>

            {/* Sticker Selector */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-bold text-white/80">Sticker:</span>
              {(['heart', 'sparkles', 'star', 'crown', 'flower', 'coffee', 'gift', 'camera'] as StickerType[]).map((stick) => (
                <button
                  key={stick}
                  onClick={() => setEditSticker(stick)}
                  className={`text-sm p-1 rounded hover:bg-white/10 cursor-pointer ${
                    editSticker === stick ? 'bg-pink-500/30 scale-110' : ''
                  }`}
                  title={stick}
                >
                  {stickerEmojis[stick]}
                </button>
              ))}
            </div>

            {/* Actions inside edit */}
            <div className="flex gap-2 justify-end pt-2">
              <button
                onClick={() => setIsEditing(false)}
                className="px-2.5 py-1 rounded border border-white/20 hover:bg-white/10 text-white/85 cursor-pointer"
              >
                <X size={12} className="inline mr-1" /> Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-2.5 py-1 rounded bg-pink-500 text-white hover:bg-pink-600 cursor-pointer flex items-center font-semibold"
              >
                <Check size={12} className="mr-1" /> Done
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-2 mt-2">
            <div className="text-center">
              <h3 className="font-handwritten text-2xl font-bold tracking-tight text-pink-300 leading-tight">
                {memory.title}
              </h3>
              <p className="text-[10px] font-sans font-bold uppercase tracking-wider text-white/50 mt-0.5">
                📍 {memory.date}
              </p>
            </div>

            <p className="text-white/80 text-sm font-sans leading-relaxed text-center italic">
              "{memory.description}"
            </p>

            {/* Tags display */}
            {memory.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 justify-center pt-2">
                {memory.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-white/10 text-[10px] font-bold text-pink-300 px-2 py-0.5 rounded border border-white/10"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Quick Actions (Floating on hover) */}
            <div className="opacity-0 group-hover:opacity-100 flex items-center justify-center gap-4 pt-3 border-t border-dashed border-white/10 transition-opacity duration-200">
              <button
                onClick={() => setIsEditing(true)}
                className="text-white/60 hover:text-pink-400 p-1 rounded-full hover:bg-white/10 cursor-pointer transition-colors"
                title="Edit this card"
              >
                <Edit3 size={15} />
              </button>
              <button
                onClick={rotateCard}
                className="text-white/60 hover:text-sky-400 p-1 rounded-full hover:bg-white/10 cursor-pointer transition-colors"
                title="Rotate card"
              >
                <RotateCw size={15} />
              </button>
              <button
                onClick={() => onDeleteMemory(memory.id)}
                className="text-white/40 hover:text-rose-400 p-1 rounded-full hover:bg-white/10 cursor-pointer transition-colors"
                title="Delete memory"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
