const trackListElement = document.getElementById('trackList');
const searchInput = document.getElementById('searchInput');
const searchQueryText = document.getElementById('searchQueryText');
const searchCountText = document.getElementById('searchCountText');
const trackTitle = document.getElementById('trackTitle');
const trackArtist = document.getElementById('trackArtist');
const playPauseBtn = document.getElementById('playPauseBtn');
const heroPlayBtn = document.getElementById('heroPlayBtn');
const heroLikeBtn = document.getElementById('heroLikeBtn');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const progress = document.getElementById('progress');
const timeCurrent = document.getElementById('timeCurrent');
const timeTotal = document.getElementById('timeTotal');
const bottomTrackTitle = document.getElementById('bottomTrackTitle');
const bottomTrackArtist = document.getElementById('bottomTrackArtist');
const allShowBtn = document.getElementById('allShowBtn');
const playerFrame = document.getElementById('player');
const videoPlayerWrapper = document.getElementById('videoPlayerWrapper');

const favoritesListEl = document.getElementById('favoritesList');
const playlistsListEl = document.getElementById('playlistsList');
const historyListEl = document.getElementById('historyList');
const windowPanels = Array.from(document.querySelectorAll('.window-panel'));
const playlistTiles = Array.from(document.querySelectorAll('.playlist-tile'));
const recentCards = Array.from(document.querySelectorAll('.card-small'));
const pillButtons = Array.from(document.querySelectorAll('.pill'));
const railButtons = Array.from(document.querySelectorAll('.rail-btn'));

const YOUTUBE_SEARCH_SERVER = 'http://localhost:8000/search';

let searchResults = [];
let currentIndex = 0;
let isPlaying = false;
let player = null;
let apiReady = false;
let searchTimeout = null;
let favorites = [];
let historyItems = [];

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60) || 0;
  const secs = Math.floor(seconds % 60) || 0;
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

function getSearchUrl(query) {
  return `${YOUTUBE_SEARCH_SERVER}?q=${encodeURIComponent(query)}`;
}

function renderResults() {
  trackListElement.innerHTML = '';
  if (searchResults.length === 0) {
    trackListElement.innerHTML = '<li class="track-item">Keine Ergebnisse gefunden.</li>';
    searchCountText.textContent = '0 Ergebnisse';
    return;
  }

  searchResults.forEach((track, index) => {
    const item = document.createElement('li');
    item.className = 'track-item';
    item.innerHTML = `
      <div class="track-index">${index + 1}</div>
      <div class="track-meta">
        <div class="track-name">${track.title}</div>
        <div class="track-artist-small">${track.channel} ${track.duration ? '· ' + track.duration : ''}</div>
      </div>
      <div class="track-action">▶</div>
    `;
    item.addEventListener('click', () => {
      loadTrack(index);
      playTrack();
    });
    trackListElement.appendChild(item);
  });
  updateActiveTrack();
  searchCountText.textContent = `${searchResults.length} Ergebnisse`;
}

function updateActiveTrack() {
  const items = trackListElement.querySelectorAll('.track-item');
  items.forEach((item, index) => {
    item.classList.toggle('active', index === currentIndex);
  });
}

function updateCurrentTrackDisplay(track) {
  if (!track) return;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.channel;
  bottomTrackTitle.textContent = track.title;
  bottomTrackArtist.textContent = track.channel;
  const heroCover = document.querySelector('.hero-cover');
  const bottomCover = document.querySelector('.player-info img');
  if (heroCover && track.thumbnail) {
    heroCover.src = track.thumbnail;
  }
  if (bottomCover && track.thumbnail) {
    bottomCover.src = track.thumbnail;
  }
}

function addHistory(track) {
  if (!track) return;
  const exists = historyItems.find((item) => item.videoId === track.videoId);
  if (exists) return;
  historyItems.unshift(track);
  if (historyItems.length > 10) {
    historyItems.pop();
  }
  renderHistory();
}

function addFavorite(track) {
  if (!track) return;
  const exists = favorites.find((item) => item.videoId === track.videoId);
  if (!exists) {
    favorites.push(track);
    renderFavorites();
    if (heroLikeBtn) {
      heroLikeBtn.classList.add('active');
    }
  }
}

function renderFavorites() {
  if (!favoritesListEl) return;
  favoritesListEl.innerHTML = '';
  if (favorites.length === 0) {
    favoritesListEl.innerHTML = '<li class="track-item">Noch keine Favoriten.</li>';
    return;
  }
  favorites.forEach((track) => {
    const item = document.createElement('li');
    item.className = 'track-item';
    item.innerHTML = `<div class="track-meta"><div class="track-name">${track.title}</div><div class="track-artist-small">${track.channel}</div></div>`;
    item.addEventListener('click', () => {
      const index = searchResults.findIndex((song) => song.videoId === track.videoId);
      if (index >= 0) {
        loadTrack(index);
        openPanel('panel-discover');
      }
    });
    favoritesListEl.appendChild(item);
  });
}

function renderHistory() {
  if (!historyListEl) return;
  historyListEl.innerHTML = '';
  if (historyItems.length === 0) {
    historyListEl.innerHTML = '<li class="track-item">Noch keine Historie.</li>';
    return;
  }
  historyItems.forEach((track) => {
    const item = document.createElement('li');
    item.className = 'track-item';
    item.innerHTML = `<div class="track-meta"><div class="track-name">${track.title}</div><div class="track-artist-small">${track.channel}</div></div>`;
    item.addEventListener('click', () => {
      const index = searchResults.findIndex((song) => song.videoId === track.videoId);
      if (index >= 0) {
        loadTrack(index);
        openPanel('panel-discover');
      }
    });
    historyListEl.appendChild(item);
  });
}

function renderPlaylists() {
  if (!playlistsListEl) return;
  playlistsListEl.innerHTML = '<li class="track-item">Keine gespeicherten Playlists.</li>';
}

function openPanel(panelId) {
  windowPanels.forEach((panel) => {
    panel.classList.toggle('active', panel.id === panelId);
    panel.classList.toggle('hidden', panel.id !== panelId);
  });
  railButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.panel === panelId);
  });
}

function loadTrack(index) {
  const track = searchResults[index];
  if (!track) return;

  currentIndex = index;
  updateCurrentTrackDisplay(track);
  updateActiveTrack();
  addHistory(track);

  if (videoPlayerWrapper) {
    videoPlayerWrapper.classList.remove('hidden');
  }

  if (apiReady && player) {
    player.loadVideoById(track.videoId);
  }
}

function onPlayerReady() {
  apiReady = true;
  if (searchResults.length > 0) {
    loadTrack(currentIndex);
  }
}

function onPlayerStateChange(event) {
  const state = event.data;
  if (state === YT.PlayerState.PLAYING) {
    isPlaying = true;
  } else if (state === YT.PlayerState.PAUSED || state === YT.PlayerState.ENDED) {
    isPlaying = false;
    if (state === YT.PlayerState.ENDED) {
      nextTrack();
    }
  }
  updatePlayButton();
}

function playTrack() {
  if (!player || !apiReady) return;
  player.playVideo();
}

function pauseTrack() {
  if (!player || !apiReady) return;
  player.pauseVideo();
}

function togglePlayPause() {
  if (isPlaying) {
    pauseTrack();
  } else {
    playTrack();
  }
}

function nextTrack() {
  if (searchResults.length === 0) return;
  const nextIndex = (currentIndex + 1) % searchResults.length;
  loadTrack(nextIndex);
  playTrack();
}

function prevTrack() {
  if (searchResults.length === 0) return;
  const prevIndex = (currentIndex - 1 + searchResults.length) % searchResults.length;
  loadTrack(prevIndex);
  playTrack();
}

function updatePlayButton() {
  playPauseBtn.textContent = isPlaying ? '⏸' : '▶';
  if (heroPlayBtn) {
    heroPlayBtn.textContent = isPlaying ? '⏸ Pause' : '▶ Abspielen';
  }
}

function updateProgress() {
  if (!player || !apiReady) return;
  const duration = player.getDuration();
  if (!duration || isNaN(duration) || duration === 0) {
    timeCurrent.textContent = '0:00';
    timeTotal.textContent = '0:00';
    progress.value = 0;
    return;
  }
  const currentTime = player.getCurrentTime();
  const percent = (currentTime / duration) * 100;
  progress.value = percent;
  timeCurrent.textContent = formatTime(currentTime);
  timeTotal.textContent = formatTime(duration);
}

function seekTrack(event) {
  if (!player || !apiReady) return;
  const duration = player.getDuration();
  if (!duration || isNaN(duration)) return;
  const targetTime = (event.target.value / 100) * duration;
  player.seekTo(targetTime, true);
}

function showMessage(text) {
  trackListElement.innerHTML = `<li class="track-item">${text}</li>`;
}

function performSearch(query) {
  const searchText = query.trim() || 'musik';
  searchQueryText.textContent = searchText ? `"${searchText}"` : 'YouTube-Musik';

  fetch(getSearchUrl(searchText))
    .then(response => response.json())
    .then(data => {
      searchResults = data.results || [];
      currentIndex = 0;
      renderResults();
      if (searchResults.length > 0) {
        loadTrack(0);
      } else {
        trackTitle.textContent = 'Keine Musik gefunden';
        trackArtist.textContent = 'Versuche einen anderen Suchbegriff';
      }
    })
    .catch(() => {
      showMessage('Fehler beim Laden der Suche. Stelle sicher, dass der Server läuft.');
      searchCountText.textContent = '0 Ergebnisse';
    });
}

function attachInteractiveHandlers() {
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      openPanel('panel-discover');
      performSearch(searchInput.value);
    }, 300);
  });

  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      openPanel('panel-discover');
      performSearch(searchInput.value);
    }
  });

  playPauseBtn.addEventListener('click', togglePlayPause);
  if (heroPlayBtn) heroPlayBtn.addEventListener('click', () => {
    if (searchResults.length === 0) {
      searchInput.value = 'Top Hits';
      performSearch('Top Hits');
    } else {
      togglePlayPause();
    }
  });
  if (heroLikeBtn) heroLikeBtn.addEventListener('click', () => {
    const currentTrack = searchResults[currentIndex];
    addFavorite(currentTrack);
  });
  nextBtn.addEventListener('click', nextTrack);
  prevBtn.addEventListener('click', prevTrack);
  progress.addEventListener('input', seekTrack);

  if (allShowBtn) {
    allShowBtn.addEventListener('click', () => {
      openPanel('panel-discover');
      performSearch('Top Hits');
    });
  }

  pillButtons.forEach((button) => {
    button.addEventListener('click', () => {
      pillButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      openPanel('panel-discover');
      performSearch(button.textContent);
    });
  });

  playlistTiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const title = tile.querySelector('span')?.textContent || 'Musik';
      searchInput.value = title;
      openPanel('panel-discover');
      performSearch(title);
    });
  });

  recentCards.forEach((card) => {
    card.addEventListener('click', () => {
      const title = card.dataset.search || card.querySelector('h3')?.textContent || 'Musik';
      searchInput.value = title;
      openPanel('panel-discover');
      performSearch(title);
    });
  });

  railButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const panelId = button.dataset.panel;
      if (panelId) {
        openPanel(panelId);
      }
    });
  });
}

function initializePlayer() {
  if (!playerFrame) return;

  player = new YT.Player('player', {
    height: '280',
    width: '100%',
    videoId: '',
    playerVars: {
      autoplay: 0,
      controls: 0,
      modestbranding: 1,
      rel: 0,
      enablejsapi: 1,
      origin: window.location.origin,
    },
    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange,
    },
  });
}

window.onYouTubeIframeAPIReady = initializePlayer;

attachInteractiveHandlers();
renderFavorites();
renderHistory();
renderPlaylists();
renderResults();
performSearch('musik');
setInterval(updateProgress, 300);
