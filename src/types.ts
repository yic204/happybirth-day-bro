export type TapeColor = 'beige' | 'pink' | 'blue';
export type StickerType = 'heart' | 'sparkles' | 'star' | 'crown' | 'flower' | 'coffee' | 'gift' | 'camera';

export interface Memory {
  id: string;
  title: string;
  description: string;
  imageUrl: string; // preloaded key or local base64 string
  date: string;
  tags: string[];
  sticker: StickerType;
  tapeColor: TapeColor;
  rotation: number; // angle in degrees for scrapbook aesthetic
  createdBy: 'user' | 'bestie';
  createdAt: number;
}

export interface FriendshipClock {
  startDate: string; // ISO date string "2021-01-01" or similar
  label: string;
}

export interface BestieMessage {
  id: string;
  author: string;
  content: string;
  timestamp: string;
  avatarSeed: string;
}
