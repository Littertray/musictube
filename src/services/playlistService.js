const STORAGE_KEY = 'music_app_playlists';

function safeParse(value) {
  try {
    return JSON.parse(value);
  } catch {
    return [];
  }
}

export function createPlaylist(name) {
  const playlists = getPlaylists();
  const newPlaylist = {
    id: `${Date.now()}`,
    name,
    songs: []
  };
  playlists.push(newPlaylist);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(playlists));
  return newPlaylist;
}

export function getPlaylists() {
  return safeParse(localStorage.getItem(STORAGE_KEY)) || [];
}

export function addSong(playlistId, song) {
  const playlists = getPlaylists();
  const playlist = playlists.find((item) => item.id === playlistId);
  if (!playlist) return playlists;
  playlist.songs = playlist.songs.filter((existing) => existing.id !== song.id).concat(song);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(playlists));
  return playlists;
}

export function removeSong(playlistId, songId) {
  const playlists = getPlaylists();
  const playlist = playlists.find((item) => item.id === playlistId);
  if (!playlist) return playlists;
  playlist.songs = playlist.songs.filter((song) => song.id !== songId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(playlists));
  return playlists;
}

export function deletePlaylist(id) {
  const playlists = getPlaylists().filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(playlists));
  return playlists;
}
