function SongCard({ song }) {
  return (
    <article className="card song-card hover-lift">
      <img src={song.thumbnail} alt={song.title} className="song-thumb" />
      <div>
        <h3>{song.title}</h3>
        <p className="player-subtitle">{song.artist}</p>
      </div>
    </article>
  );
}

export default SongCard;
