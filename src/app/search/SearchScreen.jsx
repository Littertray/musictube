import SearchBar from '../../components/inputs/SearchBar.jsx';
import SearchResultCard from '../../components/cards/SearchResultCard.jsx';

function SearchScreen({ searchQuery, searchResults, searchError, onSearch, favorites, onToggleFavorite, playlists, onAddToPlaylist, onPlayTrack }) {
  return (
    <section className="page-shell fade-in">
      <div className="search-panel card hover-lift">
        <h1 className="screen-title">Search on YouTube</h1>
        <p className="subtitle">Type a song, artist or video title and get instant results from YouTube.</p>
        <SearchBar value={searchQuery} onChange={onSearch} />
      </div>

      {searchError && searchQuery && (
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
        ) : searchQuery && !searchError ? (
          <div className="card">
            <p className="subtitle">No results found for "{searchQuery}".</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default SearchScreen;

