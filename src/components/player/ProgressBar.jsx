function ProgressBar({ progress = 0, onSeek }) {
  function handleClick(e) {
    if (!onSeek) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    onSeek(Math.max(0, Math.min(100, pct)));
  }

  return (
    <div
      className="progress-wrapper"
      onClick={handleClick}
      style={{ cursor: onSeek ? 'pointer' : 'default' }}
    >
      <div className="progress-track" />
      <div className="progress-fill" style={{ width: `${progress}%` }} />
    </div>
  );
}

export default ProgressBar;
