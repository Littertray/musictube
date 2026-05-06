function FavoritesScreen({ favorites, onPlayTrack }) {
  return (
    <section className="page-shell fade-in">
      <div>
        <h1 className="screen-title">Favorites</h1>
        <p className="subtitle">Songs you've marked as favorites will appear here.</p>
      </div>

      <div className="playlist-songs-list">
        {favorites.length > 0 ? (
          favorites.map((track) => (
            <div key={track.id} className="card playlist-song-row hover-lift">
              <img src={track.thumbnail} alt={track.title} className="result-thumb" />
              <div className="result-body">
                <p className="player-title">{track.title}</p>
                <p className="player-subtitle">{track.channel}</p>
              </div>
              <button
                className="primary-btn"
                onClick={() => onPlayTrack(track, favorites)}
                title="Play"
              >
                ▶
              </button>
            </div>
          ))
        ) : (
          <div className="card hover-lift">
            <p className="subtitle">You haven't liked any songs yet. Heart a song from Search to add it here.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default FavoritesScreen;
