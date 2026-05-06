function ArtistCard({ artist }) {
  return (
    <article className="card artist-card hover-lift">
      <div className="artist-avatar">{artist.name[0]}</div>
      <div>
        <h3>{artist.name}</h3>
        <p className="player-subtitle">{artist.genre}</p>
      </div>
    </article>
  );
}

export default ArtistCard;
