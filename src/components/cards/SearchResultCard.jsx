import { useEffect, useRef, useState } from 'react';

function SearchResultCard({ result, onSelect, isFavorite, onToggleFavorite, playlists, onAddToPlaylist }) {
  const [showPlaylistMenu, setShowPlaylistMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!showPlaylistMenu) return;
    function handleOutsideClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowPlaylistMenu(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showPlaylistMenu]);

  return (
    <article className="card search-result-card hover-lift" onClick={onSelect}>
      <img src={result.thumbnail} alt={result.title} className="result-thumb" />
      <div className="result-body">
        <h3>{result.title}</h3>
        <p className="player-subtitle">{result.channel}</p>
      </div>
      <div className="result-meta">
        <span>{result.duration}</span>
        <button
          className={`icon-btn ${isFavorite ? 'active' : ''}`}
          onClick={(e) => { e.stopPropagation(); onToggleFavorite(); }}
          title="Favorite"
        >
          ♥
        </button>
        {playlists && playlists.length > 0 && (
          <div className="playlist-menu-wrap" ref={menuRef} onClick={(e) => e.stopPropagation()}>
            <button
              className="icon-btn"
              onClick={() => setShowPlaylistMenu((prev) => !prev)}
              title="Add to playlist"
            >
              +
            </button>
            {showPlaylistMenu && (
              <div className="playlist-dropdown">
                <p className="playlist-dropdown-label">Add to playlist</p>
                {playlists.map((pl) => (
                  <button
                    key={pl.id}
                    className="playlist-dropdown-item"
                    onClick={() => { onAddToPlaylist(result, pl.id); setShowPlaylistMenu(false); }}
                  >
                    {pl.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default SearchResultCard;

