function RepeatButton({ active, onClick }) {
  return (
    <button className={`icon-btn ${active ? 'active' : ''}`} onClick={onClick} title="Repeat">
      ⟳
    </button>
  );
}

export default RepeatButton;
