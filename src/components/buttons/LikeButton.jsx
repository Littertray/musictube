function LikeButton({ active, onClick }) {
  return (
    <button className={`icon-btn ${active ? 'active' : ''}`} onClick={onClick}>
      ♥
    </button>
  );
}

export default LikeButton;
