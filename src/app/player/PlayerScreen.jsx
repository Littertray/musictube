import ProgressBar from '../../components/player/ProgressBar.jsx';
import VolumeSlider from '../../components/inputs/VolumeSlider.jsx';
import PlayButton from '../../components/buttons/PlayButton.jsx';
import ShuffleButton from '../../components/buttons/ShuffleButton.jsx';
import RepeatButton from '../../components/buttons/RepeatButton.jsx';

function PlayerScreen({ currentTrack, isPlaying, setIsPlaying, volume, setVolume, progress, onSeek, onNext, onPrev, shuffle, setShuffle, repeat, setRepeat }) {
  return (
    <section className="page-shell fade-in">
      <div className="card player-card hover-lift">
        <div className="player-hero">
          <img src={currentTrack.thumbnail} alt={currentTrack.title} className="player-cover" />
          <div>
            <span className="card-tag">Now Playing</span>
            <h1 className="screen-title">{currentTrack.title}</h1>
            <p className="subtitle">{currentTrack.channel}</p>
          </div>
        </div>

        <div className="player-controls-row">
          <ShuffleButton active={shuffle} onClick={() => setShuffle((prev) => !prev)} />
          <button className="icon-btn" onClick={onPrev} title="Previous">⏮</button>
          <PlayButton isPlaying={isPlaying} onClick={() => setIsPlaying((prev) => !prev)} />
          <button className="icon-btn" onClick={onNext} title="Next">⏭</button>
          <RepeatButton active={repeat} onClick={() => setRepeat((prev) => !prev)} />
        </div>

        <div className="card card-dark">
          <ProgressBar progress={progress} onSeek={onSeek} />
          <VolumeSlider value={volume} onChange={setVolume} />
        </div>
      </div>
    </section>
  );
}

export default PlayerScreen;
