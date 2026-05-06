import SongCard from '../../components/cards/SongCard.jsx';

const recommendations = [
  { id: 'a1', title: 'Luna Drift', artist: 'Neon Pulse', thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80' },
  { id: 'a2', title: 'Night Vision', artist: 'Violet Echo', thumbnail: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80' },
  { id: 'a3', title: 'Sky Parade', artist: 'Aurora Flow', thumbnail: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80' }
];

function HomeScreen({ currentTrack }) {
  return (
    <section className="page-shell fade-in">
      <div>
        <h1 className="screen-title">Discover your next favorite tune</h1>
        <p className="subtitle">Search YouTube seamlessly and play your favorite music with a modern dark UI.</p>
      </div>

      <div className="grid-two">
        {recommendations.map((song) => (
          <SongCard key={song.id} song={song} />
        ))}
      </div>

      <div className="card">
        <h2>Currently playing</h2>
        <div className="mini-player-preview">
          <img src={currentTrack.thumbnail} alt={currentTrack.title} />
          <div>
            <p className="player-title">{currentTrack.title}</p>
            <p className="player-subtitle">{currentTrack.channel}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeScreen;
