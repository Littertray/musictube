function Sidebar({ screens, activeScreen, onNavigate }) {
  return (
    <aside className="card sidebar-card">
      <div className="brand-block">
        <div className="brand-icon">♫</div>
        <div>
          <p className="eyebrow">Music Tube</p>
          <h2>Free streaming</h2>
        </div>
      </div>

      <nav className="nav-list">
        {screens.map((screen) => (
          <button
            key={screen.id}
            className={`nav-button ${activeScreen === screen.id ? 'active' : ''}`}
            onClick={() => onNavigate(screen.id)}
          >
            {screen.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
