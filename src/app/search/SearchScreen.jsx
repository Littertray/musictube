import { useState } from 'react';
import SearchBar from '../../components/inputs/SearchBar.jsx';
import SearchResultCard from '../../components/cards/SearchResultCard.jsx';

function SearchScreen({ searchQuery, searchResults, searchError, isSearching, onSearch, favorites, onToggleFavorite, playlists, onAddToPlaylist, onPlayTrack }) {
  const [inputValue, setInputValue] = useState(searchQuery || '');

  return (
    <section className="page-shell fade-in">
      <div className="search-panel card hover-lift">
        <h1 className="screen-title">Search on YouTube</h1>
        <p className="subtitle">Type a song, artist or video title — press Enter or click Search.</p>
        <SearchBar
          value={inputValue}
          onChange={setInputValue}
          onSubmit={onSearch}
        />
      </div>

      {isSearching && (
        <div className="card" style={{ textAlign: 'center', padding: '32px' }}>
          <p className="subtitle" style={{ margin: 0 }}>⏳ Searching... (server may take up to 30s to wake up)</p>
        </div>
      )}

      {searchError && searchQuery && !isSearching && (
        <div className="card error-card">
          <p>⚠️ {searchError}</p>
        </div>
      )}

      <div className="results-grid">
        {searchResults.length > 0 ? (
          searchResults.map((result) => (
            <SearchResultCard
              key={result.id}
              result={result}
              onSelect={() => onPlayTrack(result, searchResults)}
              isFavorite={favorites.some((item) => item.id === result.id)}
              onToggleFavorite={() => onToggleFavorite(result)}
              playlists={playlists}
              onAddToPlaylist={onAddToPlaylist}
            />
          ))
        ) : searchQuery && !searchError && !isSearching ? (
          <div className="card">
            <p className="subtitle">No results found for "{searchQuery}".</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default SearchScreen;

