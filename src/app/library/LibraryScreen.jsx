function LibraryScreen({ playlists, onNavigate }) {
  return (
    <section className="page-shell fade-in">
      <div>
        <h1 className="screen-title">Your library</h1>
        <p className="subtitle">Access your playlists and saved music.</p>
      </div>

      <div className="grid-two">
        <button className="card hover-lift library-card" onClick={() => onNavigate('playlists')}>
          <h2>Saved playlists</h2>
          <p>{playlists.length} playlist{playlists.length !== 1 ? 's' : ''} stored locally.</p>
          <span className="library-arrow">→</span>
        </button>
      </div>
    </section>
  );
}

export default LibraryScreen;
