function SearchBar({ value, onChange, onSubmit }) {
  function handleKey(e) {
    if (e.key === 'Enter' && value.trim()) onSubmit(value.trim());
  }

  return (
    <div className="search-bar-card" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <input
        className="search-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKey}
        placeholder="Search on YouTube — press Enter"
      />
      <button
        className="primary-btn"
        style={{ whiteSpace: 'nowrap', padding: '10px 20px' }}
        onClick={() => value.trim() && onSubmit(value.trim())}
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
