import type { User, ActionType, Action, ActionHistory, Avatar, FaceFeatures, FaceFeatureOptions, Item } from '../types';

const API_BASE_URL = 'http://localhost:8080/api/v1';

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}

export const api = {
  // User
  getMe: () => request<User>('/users/me'),
  updateMe: (data: { name: string }) => 
    request<User>('/users/me', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // Actions
  getActionTypes: () => request<ActionType[]>('/actions'),
  createAction: (data: { action_type_id: string; note?: string }) =>
    request<Action>('/actions', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  getActionHistory: () => request<ActionHistory[]>('/actions/history'),

  // Avatar
  getAvatar: () => request<Avatar>('/avatar'),
  equipItem: (data: { item_id: string; slot: string }) =>
    request<Avatar>('/avatar/equip', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  getFaceOptions: () => request<FaceFeatureOptions>('/avatar/face-options'),
  updateFaceFeatures: (data: { face_features: FaceFeatures; hair?: string }) =>
    request<Avatar>('/avatar/face-features', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  // Items
  getItems: () => request<Item[]>('/items'),
  getUnlockedItems: () => request<Item[]>('/items/unlocked'),
};
