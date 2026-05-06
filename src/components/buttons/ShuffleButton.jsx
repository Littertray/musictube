function ShuffleButton({ active, onClick }) {
  return (
    <button className={`icon-btn ${active ? 'active' : ''}`} onClick={onClick} title="Shuffle">
      ⇄
    </button>
  );
}

export default ShuffleButton;
