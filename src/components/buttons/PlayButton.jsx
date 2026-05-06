function PlayButton({ isPlaying, onClick }) {
  return (
    <button className="primary-btn glow-pulse" onClick={onClick}>
      {isPlaying ? 'Pause' : 'Play'}
    </button>
  );
}

export default PlayButton;
