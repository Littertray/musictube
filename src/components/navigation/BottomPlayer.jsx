function BottomPlayer({ track, isPlaying, progress, onTogglePlay, onNext, onPrev, onNavigateToPlayer }) {
  return (
    <div className="bottom-player card slide-up">
      <div className="bottom-player-left" onClick={onNavigateToPlayer} style={{ cursor: 'pointer' }}>
        <img src={track.thumbnail} alt={track.title} />
        <div>
          <p className="player-title">{track.title}</p>
          <p className="player-subtitle">{track.channel}</p>
        </div>
      </div>
      <div className="bottom-player-controls">
        <button className="icon-btn" onClick={onPrev} title="Previous">⏮</button>
        <button className="icon-btn glow-pulse" onClick={onTogglePlay}>
          {isPlaying ? '⏸' : '▶'}
        </button>
        <button className="icon-btn" onClick={onNext} title="Next">⏭</button>
      </div>
      <div className="bottom-player-progress">
        <div className="progress-wrapper">
          <div className="progress-track" />
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

export default BottomPlayer;
