const USER_KEY = 'music_app_user';

export function getUserData() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY)) || { favorites: [], recent: [] };
  } catch {
    return { favorites: [], recent: [] };
  }
}

export function saveFavorites(favorites) {
  const user = getUserData();
  user.favorites = favorites;
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function saveRecent(recent) {
  const user = getUserData();
  user.recent = recent;
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}
