import { getUserData, saveFavorites } from '../../services/userService.js';

export function getFavorites() {
  return getUserData().favorites || [];
}

export function toggleFavorite(favorites, song) {
  const exists = favorites.some((item) => item.id === song.id);
  const updated = exists ? favorites.filter((item) => item.id !== song.id) : [...favorites, song];
  saveFavorites(updated);
  return updated;
}
