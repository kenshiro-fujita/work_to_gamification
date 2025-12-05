// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_id: string;
  points: number;
  level: number;
  created_at: string;
  updated_at: string;
}

// Action types
export interface ActionType {
  id: string;
  name: string;
  description: string;
  points: number;
  icon: string;
  category: string;
}

export interface Action {
  id: string;
  user_id: string;
  action_type: ActionType;
  note?: string;
  points_earned: number;
  created_at: string;
}

export interface ActionHistory {
  date: string;
  actions: Action[];
  total_points: number;
}

// Avatar types
export interface FaceFeatures {
  face_shape: string;  // 輪郭
  eyes: string;        // 目
  ears: string;        // 耳
  nose: string;        // 鼻
  lips: string;        // 唇
  chin: string;        // 顎の形
  beard: string;       // 顎髭
}

export interface EquippedItems {
  hair?: string;
  top?: string;
  bottom?: string;
  shoes?: string;
  accessory?: string;
  background?: string;
}

export interface Avatar {
  id: string;
  user_id: string;
  equipped_items: EquippedItems;
  face_features: FaceFeatures;
}

// Face feature option
export interface FaceFeatureOption {
  id: string;
  name: string;
}

export type FaceFeatureOptions = Record<string, FaceFeatureOption[]>;

// Item types
export type ItemSlot = 'hair' | 'top' | 'bottom' | 'shoes' | 'accessory' | 'background';
export type ItemRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface Item {
  id: string;
  name: string;
  description: string;
  slot: ItemSlot;
  rarity: ItemRarity;
  points_required: number;
  image_url: string;
}
