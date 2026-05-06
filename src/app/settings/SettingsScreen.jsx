function SettingsScreen({ volume, setVolume }) {
  function handleClearData() {
    if (window.confirm('Clear all playlists and favorites? This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  }

  return (
    <section className="page-shell fade-in">
      <div>
        <h1 className="screen-title">Settings</h1>
        <p className="subtitle">App settings and personalization options.</p>
      </div>

      <div className="card hover-lift">
        <h2>Volume</h2>
        <p className="player-subtitle">Global playback volume.</p>
        <div style={{ marginTop: '16px', display: 'grid', gap: '8px' }}>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            style={{ width: '100%' }}
          />
          <p className="player-subtitle">{volume}%</p>
        </div>
      </div>

      <div className="card hover-lift">
        <h2>Theme</h2>
        <p>Dark mode with violet accents is active.</p>
      </div>

      <div className="card hover-lift">
        <h2>Data</h2>
        <p className="player-subtitle" style={{ marginBottom: '16px' }}>Remove all saved playlists and favorites from local storage.</p>
        <button className="secondary-btn" onClick={handleClearData}>Clear all data</button>
      </div>
    </section>
  );
}

export default SettingsScreen;
