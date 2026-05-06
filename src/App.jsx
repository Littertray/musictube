import { useCallback, useEffect, useRef, useState } from 'react';
import Sidebar from './components/navigation/Sidebar.jsx';
import BottomPlayer from './components/navigation/BottomPlayer.jsx';
import HomeScreen from './app/home/HomeScreen.jsx';
import SearchScreen from './app/search/SearchScreen.jsx';
import PlayerScreen from './app/player/PlayerScreen.jsx';
import LibraryScreen from './app/library/LibraryScreen.jsx';
import PlaylistsScreen from './app/playlists/PlaylistsScreen.jsx';
import SettingsScreen from './app/settings/SettingsScreen.jsx';
import { searchYouTube } from './features/youtube/index.js';
import { loadPlaylists, addSong } from './features/playlist/index.js';
import { getFavorites, toggleFavorite } from './features/favorites/index.js';

const screens = [
  { id: 'home', label: 'Home' },
  { id: 'search', label: 'Search' },
  { id: 'player', label: 'Player' },
  { id: 'library', label: 'Library' },
  { id: 'playlists', label: 'Playlists' },
  { id: 'settings', label: 'Settings' },
];

const defaultSong = {
  id: 'dQw4w9WgXcQ',
  title: 'Hidden Gem',
  channel: 'Artist Channel',
  duration: '3:14',
  thumbnail: 'https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
};

// Singleton YouTube IFrame API loader
let _ytApiLoaded = false;
let _ytApiReady = false;
const _ytCallbacks = [];
function loadYTApi() {
  if (_ytApiLoaded) return;
  _ytApiLoaded = true;
  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);
  window.onYouTubeIframeAPIReady = () => {
    _ytApiReady = true;
    _ytCallbacks.forEach((cb) => cb());
    _ytCallbacks.length = 0;
  };
}
function onYTReady(cb) {
  if (_ytApiReady) cb();
  else _ytCallbacks.push(cb);
}

function App() {
  const [activeScreen, setActiveScreen] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searchError, setSearchError] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(defaultSong);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playlists, setPlaylists] = useState(loadPlaylists());
  const [favorites, setFavorites] = useState(getFavorites());
  const [volume, setVolume] = useState(65);
  const [progress, setProgress] = useState(0);
  const [queue, setQueue] = useState([defaultSong]);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);

  const ytPlayerRef = useRef(null);
  const ytContainerRef = useRef(null);
  const progressTimerRef = useRef(null);
  // Refs so YT event callbacks always read latest values without stale closures
  const currentTrackRef = useRef(currentTrack);
  const queueRef = useRef(queue);
  const repeatRef = useRef(repeat);
  const shuffleRef = useRef(shuffle);
  const handleNextRef = useRef(null);

  useEffect(() => { currentTrackRef.current = currentTrack; }, [currentTrack]);
  useEffect(() => { queueRef.current = queue; }, [queue]);
  useEffect(() => { repeatRef.current = repeat; }, [repeat]);
  useEffect(() => { shuffleRef.current = shuffle; }, [shuffle]);

  // Initialize YouTube IFrame API once
  useEffect(() => {
    loadYTApi();
    onYTReady(() => {
      if (!ytContainerRef.current) return;
      ytPlayerRef.current = new window.YT.Player(ytContainerRef.current, {
        videoId: defaultSong.id,
        playerVars: { autoplay: 0, controls: 0, modestbranding: 1, rel: 0 },
        events: {
          onStateChange: (e) => {
            const playing = e.data === window.YT.PlayerState.PLAYING;
            setIsPlaying(playing);
            if (playing) {
              clearInterval(progressTimerRef.current);
              progressTimerRef.current = setInterval(() => {
                const p = ytPlayerRef.current;
                if (!p?.getCurrentTime) return;
                const dur = p.getDuration();
                if (dur > 0) setProgress(Math.round((p.getCurrentTime() / dur) * 100));
              }, 500);
            } else {
              clearInterval(progressTimerRef.current);
              if (e.data === window.YT.PlayerState.ENDED) {
                if (repeatRef.current) {
                  ytPlayerRef.current?.seekTo(0, true);
                  ytPlayerRef.current?.playVideo();
                } else {
                  handleNextRef.current?.();
                }
              }
            }
          },
        },
      });
    });
    return () => clearInterval(progressTimerRef.current);
  }, []);

  // Sync track changes to YT player
  useEffect(() => {
    const p = ytPlayerRef.current;
    if (!p?.loadVideoById) return;
    setProgress(0);
    if (isPlaying) p.loadVideoById(currentTrack.id);
    else p.cueVideoById(currentTrack.id);
  }, [currentTrack.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync play/pause
  useEffect(() => {
    const p = ytPlayerRef.current;
    if (!p?.playVideo) return;
    if (isPlaying) p.playVideo();
    else p.pauseVideo();
  }, [isPlaying]);

  // Sync volume
  useEffect(() => {
    const p = ytPlayerRef.current;
    if (!p?.setVolume) return;
    p.setVolume(volume);
  }, [volume]);

  function playTrack(track, queueTracks) {
    setCurrentTrack(track);
    setIsPlaying(true);
    if (queueTracks?.length > 0) setQueue(queueTracks);
  }

  function handleNext() {
    const q = queueRef.current;
    const cur = currentTrackRef.current;
    if (shuffleRef.current && q.length > 1) {
      let idx;
      do { idx = Math.floor(Math.random() * q.length); } while (q[idx].id === cur.id);
      playTrack(q[idx], q);
    } else {
      const idx = q.findIndex((t) => t.id === cur.id);
      const next = idx === -1 || idx === q.length - 1 ? q[0] : q[idx + 1];
      if (next) playTrack(next, q);
    }
  }

  function handlePrev() {
    const q = queueRef.current;
    const cur = currentTrackRef.current;
    const idx = q.findIndex((t) => t.id === cur.id);
    const prev = idx <= 0 ? q[q.length - 1] : q[idx - 1];
    if (prev) playTrack(prev, q);
  }

  // Keep handleNextRef up-to-date for the YT onStateChange closure
  useEffect(() => { handleNextRef.current = handleNext; });

  function handleSeek(pct) {
    const p = ytPlayerRef.current;
    if (!p?.getDuration) return;
    p.seekTo((p.getDuration() * pct) / 100, true);
    setProgress(pct);
  }

  const handleAddToPlaylist = useCallback((song, playlistId) => {
    setPlaylists(addSong(playlistId, song));
  }, []);

  const handleToggleFavorite = useCallback((song) => {
    setFavorites((prev) => toggleFavorite(prev, song));
  }, []);

  const performSearch = useCallback(async (query) => {
    setSearchQuery(query);
    setSearchError(null);
    setSearchResults([]);
    if (!query.trim()) return;
    setIsSearching(true);
    try {
      const results = await searchYouTube(query);
      setSearchResults(results);
    } catch {
      setSearchError('Search failed. The server might be starting up — try again in 30 seconds.');
    } finally {
      setIsSearching(false);
    }
  }, []);

  function renderScreen() {
    switch (activeScreen) {
      case 'search':
        return (
          <SearchScreen
            searchQuery={searchQuery}
            searchResults={searchResults}
            searchError={searchError}
            isSearching={isSearching}
            onSearch={performSearch}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            playlists={playlists}
            onAddToPlaylist={handleAddToPlaylist}
            onPlayTrack={playTrack}
          />
        );
      case 'player':
        return (
          <PlayerScreen
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            volume={volume}
            setVolume={setVolume}
            progress={progress}
            onSeek={handleSeek}
            onNext={handleNext}
            onPrev={handlePrev}
            shuffle={shuffle}
            setShuffle={setShuffle}
            repeat={repeat}
            setRepeat={setRepeat}
          />
        );
      case 'library':
        return <LibraryScreen playlists={playlists} onNavigate={setActiveScreen} />;
      case 'playlists':
        return <PlaylistsScreen playlists={playlists} setPlaylists={setPlaylists} onPlayTrack={playTrack} />;
      case 'settings':
        return <SettingsScreen volume={volume} setVolume={setVolume} />;
      default:
        return <HomeScreen currentTrack={currentTrack} favorites={favorites} />;
    }
  }

  return (
    <div className="app-shell layout-shell">
      <Sidebar screens={screens} activeScreen={activeScreen} onNavigate={setActiveScreen} />
      <main className="content-shell">{renderScreen()}</main>
      {/* Hidden YouTube audio player – always in DOM so audio persists across navigation */}
      <div
        ref={ytContainerRef}
        style={{ position: 'fixed', width: '1px', height: '1px', top: '-10px', left: '-10px', overflow: 'hidden' }}
        aria-hidden="true"
      />
      <BottomPlayer
        track={currentTrack}
        isPlaying={isPlaying}
        progress={progress}
        onTogglePlay={() => setIsPlaying((prev) => !prev)}
        onNext={handleNext}
        onPrev={handlePrev}
        onNavigateToPlayer={() => setActiveScreen('player')}
      />
    </div>
  );
}

export default App;
