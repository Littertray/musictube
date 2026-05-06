function PlaylistCard({ playlist }) {
  return (
    <article className="card playlist-card hover-lift">
      <div className="playlist-cover">PL</div>
      <div>
        <h3>{playlist.name}</h3>
        <p className="player-subtitle">{playlist.songs.length} songs</p>
      </div>
    </article>
  );
}

export default PlaylistCard;
