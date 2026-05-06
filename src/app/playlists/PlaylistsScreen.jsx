import { useState } from 'react';
import { createPlaylist, removeSong, deletePlaylist } from '../../features/playlist/index.js';

function PlaylistsScreen({ playlists, setPlaylists, onPlayTrack }) {
  const [selectedId, setSelectedId] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState('');

  const selectedPlaylist = playlists.find((p) => p.id === selectedId);

  function handleCreate(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    const created = createPlaylist(newName.trim());
    setPlaylists((prev) => [...prev, created]);
    setNewName('');
    setShowCreate(false);
  }

  function handleDeletePlaylist(id) {
    const updated = deletePlaylist(id);
    setPlaylists(updated);
    if (selectedId === id) setSelectedId(null);
  }

  function handleRemoveSong(playlistId, songId) {
    const updated = removeSong(playlistId, songId);
    setPlaylists(updated);
  }

  if (selectedPlaylist) {
    return (
      <section className="page-shell fade-in">
        <div className="playlist-detail-header">
          <button className="secondary-btn" onClick={() => setSelectedId(null)}>← Back</button>
          <div>
            <h1 className="screen-title">{selectedPlaylist.name}</h1>
            <p className="subtitle">{selectedPlaylist.songs.length} song{selectedPlaylist.songs.length !== 1 ? 's' : ''}</p>
          </div>
          {selectedPlaylist.songs.length > 0 && (
            <button
              className="primary-btn"
              onClick={() => onPlayTrack(selectedPlaylist.songs[0], selectedPlaylist.songs)}
            >
              ▶ Play all
            </button>
          )}
        </div>

        <div className="playlist-songs-list">
          {selectedPlaylist.songs.length > 0 ? (
            selectedPlaylist.songs.map((song) => (
              <div key={song.id} className="card playlist-song-row hover-lift">
                <img src={song.thumbnail} alt={song.title} className="result-thumb" />
                <div className="result-body">
                  <p className="player-title">{song.title}</p>
                  <p className="player-subtitle">{song.channel}</p>
                </div>
                <div className="result-meta">
                  <button
                    className="primary-btn"
                    onClick={() => { onPlayTrack(song, selectedPlaylist.songs); }}
                  >
                    ▶
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() => handleRemoveSong(selectedPlaylist.id, song.id)}
                    title="Remove from playlist"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="card">
              <p className="subtitle">No songs yet. Add some from Search.</p>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="page-shell fade-in">
      <div className="playlists-header">
        <div>
          <h1 className="screen-title">Playlists</h1>
          <p className="subtitle">Create playlists and organize songs you want to keep ready.</p>
        </div>
        <button className="primary-btn" onClick={() => setShowCreate(true)}>+ New Playlist</button>
      </div>

      {showCreate && (
        <form className="card create-playlist-form" onSubmit={handleCreate}>
          <h2>New Playlist</h2>
          <input
            className="search-input"
            type="text"
            placeholder="Playlist name…"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            autoFocus
          />
          <div className="form-actions">
            <button type="submit" className="primary-btn">Create</button>
            <button type="button" className="secondary-btn" onClick={() => { setShowCreate(false); setNewName(''); }}>Cancel</button>
          </div>
        </form>
      )}

      <div className="grid-two">
        {playlists.map((playlist) => (
          <div
            key={playlist.id}
            className="card playlist-card hover-lift"
            onClick={() => setSelectedId(playlist.id)}
          >
            <div className="playlist-cover">♫</div>
            <div className="playlist-card-body">
              <h3>{playlist.name}</h3>
              <p className="player-subtitle">{playlist.songs.length} song{playlist.songs.length !== 1 ? 's' : ''}</p>
            </div>
            <button
              className="icon-btn"
              onClick={(e) => { e.stopPropagation(); handleDeletePlaylist(playlist.id); }}
              title="Delete playlist"
            >
              🗑
            </button>
          </div>
        ))}
        {playlists.length === 0 && !showCreate && (
          <div className="card">
            <p className="subtitle">No playlists yet. Create your first one!</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default PlaylistsScreen;

