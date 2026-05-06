import { createPlaylist, getPlaylists, addSong, removeSong, deletePlaylist } from '../../services/playlistService.js';

export function loadPlaylists() {
  return getPlaylists();
}

export { createPlaylist, addSong, removeSong, deletePlaylist };

export function savePlaylist(playlist) {
  const playlists = getPlaylists().map((item) => (item.id === playlist.id ? playlist : item));
  if (!playlists.find((item) => item.id === playlist.id)) {
    playlists.push(playlist);
  }
  localStorage.setItem('music_app_playlists', JSON.stringify(playlists));
  return playlists;
}
