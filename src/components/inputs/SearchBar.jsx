function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar-card">
      <input
        className="search-input"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search on YouTube"
      />
    </div>
  );
}

export default SearchBar;
