const { ipcRenderer } = require('electron');

// ================================
// STATE MANAGEMENT
// ================================
const state = {
    currentTrack: null,
    isPlaying: false,
    tracks: [],
    currentView: 'discover'
};

// ================================
// SOUNDCLOUD API (Demo with mock data)
// ================================
// Note: SoundCloud требует регистрацию приложения на https://soundcloud.com/you/apps
// Здесь используем mock данные для демонстрации
const SOUNDCLOUD_CLIENT_ID = 'fhIjdLLaR9LHveVqPs0ceTZANcYvuWvj';

// Mock trending tracks for demo
const mockTracks = [
    {
        id: 1,
        title: "Night Drive",
        artist: "Synthwave Dreams",
        duration: 245000,
        artwork: null,
        permalink: "https://soundcloud.com/example/night-drive",
        streamUrl: null
    },
    {
        id: 2,
        title: "Ocean Waves",
        artist: "Ambient Collective",
        duration: 180000,
        artwork: null,
        permalink: "https://soundcloud.com/example/ocean-waves",
        streamUrl: null
    },
    {
        id: 3,
        title: "Electric Soul",
        artist: "Future Bass",
        duration: 210000,
        artwork: null,
        permalink: "https://soundcloud.com/example/electric-soul",
        streamUrl: null
    },
    {
        id: 4,
        title: "Midnight Jazz",
        artist: "The Jazz Ensemble",
        duration: 320000,
        artwork: null,
        permalink: "https://soundcloud.com/example/midnight-jazz",
        streamUrl: null
    },
    {
        id: 5,
        title: "Digital Dreams",
        artist: "Cyber Sound",
        duration: 195000,
        artwork: null,
        permalink: "https://soundcloud.com/example/digital-dreams",
        streamUrl: null
    },
    {
        id: 6,
        title: "Tropical Sunset",
        artist: "Island Vibes",
        duration: 225000,
        artwork: null,
        permalink: "https://soundcloud.com/example/tropical-sunset",
        streamUrl: null
    }
];

// Real SoundCloud API functions (требует API ключ)
async function searchTracks(query) {
    if (!SOUNDCLOUD_CLIENT_ID || SOUNDCLOUD_CLIENT_ID === 'fhIjdLLaR9LHveVqPs0ceTZANcYvuWvj') {
        console.log('Using mock data - set your SoundCloud Client ID for real API access');
        return mockTracks.filter(track => 
            track.title.toLowerCase().includes(query.toLowerCase()) ||
            track.artist.toLowerCase().includes(query.toLowerCase())
        );
    }

    try {
        const response = await fetch(
            `https://api.soundcloud.com/tracks?q=${encodeURIComponent(query)}&client_id=${SOUNDCLOUD_CLIENT_ID}&limit=20`
        );
        const tracks = await response.json();
        return tracks.map(track => ({
            id: track.id,
            title: track.title,
            artist: track.user.username,
            duration: track.duration,
            artwork: track.artwork_url,
            permalink: track.permalink_url,
            streamUrl: track.stream_url
        }));
    } catch (error) {
        console.error('Search error:', error);
        return [];
    }
}

async function getTrendingTracks() {
    if (!SOUNDCLOUD_CLIENT_ID || SOUNDCLOUD_CLIENT_ID === 'fhIjdLLaR9LHveVqPs0ceTZANcYvuWvj') {
        return mockTracks;
    }

    try {
        const response = await fetch(
            `https://api.soundcloud.com/tracks?genres=electronic&limit=20&client_id=${SOUNDCLOUD_CLIENT_ID}`
        );
        const tracks = await response.json();
        return tracks.map(track => ({
            id: track.id,
            title: track.title,
            artist: track.user.username,
            duration: track.duration,
            artwork: track.artwork_url,
            permalink: track.permalink_url,
            streamUrl: track.stream_url
        }));
    } catch (error) {
        console.error('Trending tracks error:', error);
        return mockTracks;
    }
}

// ================================
// AUDIO PLAYER
// ================================
const audioPlayer = document.getElementById('audio-player');

function formatTime(ms) {
    const seconds = Math.floor(ms / 1000);
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function updatePlayerUI() {
    const trackTitle = document.querySelector('.track-title');
    const trackArtist = document.querySelector('.track-artist');
    const trackArtwork = document.querySelector('.track-artwork');

    if (state.currentTrack) {
        trackTitle.textContent = state.currentTrack.title;
        trackArtist.textContent = state.currentTrack.artist;
        
        if (state.currentTrack.artwork) {
            trackArtwork.innerHTML = `<img src="${state.currentTrack.artwork}" alt="${state.currentTrack.title}">`;
        } else {
            trackArtwork.innerHTML = `
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <rect width="48" height="48" rx="4" fill="#1a1a1a"/>
                    <path d="M20 32V16L32 24L20 32Z" fill="currentColor"/>
                </svg>
            `;
        }
    }
}

function playTrack(track) {
    state.currentTrack = track;
    state.isPlaying = true;
    
    updatePlayerUI();
    updatePlayButton();
    
    // Для демо используем генерацию тихого аудио
    // В реальном приложении здесь будет streamUrl из SoundCloud API
    if (track.streamUrl) {
        audioPlayer.src = track.streamUrl;
        audioPlayer.play();
    } else {
        // Demo mode - simulate playback
        console.log('Playing track:', track.title);
        simulatePlayback();
    }
    
    // Update Discord RPC
    updateDiscordPresence();
}

function simulatePlayback() {
    // Simulate audio playback for demo
    let currentTime = 0;
    const duration = state.currentTrack.duration;
    
    const interval = setInterval(() => {
        if (!state.isPlaying) {
            clearInterval(interval);
            return;
        }
        
        currentTime += 1000;
        if (currentTime >= duration) {
            clearInterval(interval);
            playNext();
            return;
        }
        
        updateProgressBar(currentTime, duration);
    }, 1000);
}

function updateProgressBar(current, total) {
    const progressFill = document.querySelector('.progress-fill');
    const timeCurrent = document.querySelector('.time-current');
    const timeTotal = document.querySelector('.time-total');
    
    const percentage = (current / total) * 100;
    progressFill.style.width = `${percentage}%`;
    
    timeCurrent.textContent = formatTime(current);
    timeTotal.textContent = formatTime(total);
}

function togglePlay() {
    if (!state.currentTrack) return;
    
    state.isPlaying = !state.isPlaying;
    
    if (state.isPlaying) {
        audioPlayer.play();
    } else {
        audioPlayer.pause();
    }
    
    updatePlayButton();
    updateDiscordPresence();
}

function updatePlayButton() {
    const playIcon = document.querySelector('.play-icon');
    const pauseIcon = document.querySelector('.pause-icon');
    
    if (state.isPlaying) {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    } else {
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    }
}

function playNext() {
    if (state.tracks.length === 0) return;
    
    const currentIndex = state.tracks.findIndex(t => t.id === state.currentTrack?.id);
    const nextIndex = (currentIndex + 1) % state.tracks.length;
    playTrack(state.tracks[nextIndex]);
}

function playPrevious() {
    if (state.tracks.length === 0) return;
    
    const currentIndex = state.tracks.findIndex(t => t.id === state.currentTrack?.id);
    const prevIndex = (currentIndex - 1 + state.tracks.length) % state.tracks.length;
    playTrack(state.tracks[prevIndex]);
}

// ================================
// DISCORD RPC
// ================================
function updateDiscordPresence() {
    if (!state.currentTrack) {
        ipcRenderer.send('clear-presence');
        return;
    }
    
    ipcRenderer.send('update-presence', {
        title: state.currentTrack.title,
        artist: state.currentTrack.artist,
        isPlaying: state.isPlaying,
        permalink: state.currentTrack.permalink
    });
}

// ================================
// UI RENDERING
// ================================
function renderTracks(tracks) {
    const tracksGrid = document.getElementById('tracks-grid');
    tracksGrid.innerHTML = '';
    
    state.tracks = tracks;
    
    tracks.forEach(track => {
        const card = document.createElement('div');
        card.className = 'track-card';
        
        const artworkUrl = track.artwork || `https://via.placeholder.com/200/ff5500/ffffff?text=${encodeURIComponent(track.title.substring(0, 2))}`;
        
        card.innerHTML = `
            <div class="track-artwork-container">
                <div class="track-artwork-img" style="background-image: url('${artworkUrl}')"></div>
                <div class="track-play-overlay">
                    <button class="play-overlay-btn">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M8 5L19 12L8 19V5Z" fill="currentColor"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="track-info">
                <div class="track-name">${track.title}</div>
                <div class="track-artist-name">${track.artist}</div>
            </div>
        `;
        
        card.addEventListener('click', () => playTrack(track));
        tracksGrid.appendChild(card);
    });
}

function switchView(viewName) {
    // Update nav
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.view === viewName) {
            item.classList.add('active');
        }
    });
    
    // Update view
    document.querySelectorAll('.view-container').forEach(view => {
        view.classList.remove('active');
    });
    document.getElementById(`${viewName}-view`).classList.add('active');
    
    state.currentView = viewName;
}

// ================================
// EVENT LISTENERS
// ================================

// Window controls
document.getElementById('minimize-btn').addEventListener('click', () => {
    ipcRenderer.send('window-minimize');
});

document.getElementById('maximize-btn').addEventListener('click', () => {
    ipcRenderer.send('window-maximize');
});

document.getElementById('close-btn').addEventListener('click', () => {
    ipcRenderer.send('window-close');
});

// Navigation
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        switchView(item.dataset.view);
    });
});

// Player controls
document.getElementById('play-pause-btn').addEventListener('click', togglePlay);

document.querySelector('.control-button.prev').addEventListener('click', playPrevious);

document.querySelector('.control-button.next').addEventListener('click', playNext);

document.querySelector('.like-button').addEventListener('click', function() {
    this.classList.toggle('liked');
});

// Volume control
const volumeSlider = document.querySelector('.volume-slider');
volumeSlider.addEventListener('input', (e) => {
    audioPlayer.volume = e.target.value / 100;
});

// Search
const searchInput = document.getElementById('search-input');
let searchTimeout;

searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    const query = e.target.value.trim();
    
    if (query.length === 0) {
        loadTrendingTracks();
        return;
    }
    
    searchTimeout = setTimeout(async () => {
        const results = await searchTracks(query);
        renderTracks(results);
    }, 500);
});

// Audio player events
audioPlayer.addEventListener('timeupdate', () => {
    if (state.currentTrack) {
        updateProgressBar(audioPlayer.currentTime * 1000, state.currentTrack.duration);
    }
});

audioPlayer.addEventListener('ended', () => {
    playNext();
});

// Progress bar seek
const progressBar = document.querySelector('.progress-bar');
progressBar.addEventListener('click', (e) => {
    if (!state.currentTrack) return;
    
    const rect = progressBar.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const seekTime = percentage * state.currentTrack.duration / 1000;
    
    audioPlayer.currentTime = seekTime;
});

// ================================
// INITIALIZATION
// ================================
async function loadTrendingTracks() {
    const tracks = await getTrendingTracks();
    renderTracks(tracks);
}

// Load tracks on startup
loadTrendingTracks();

console.log('SoundCloud Desktop loaded!');
console.log('Note: Set your SoundCloud Client ID in renderer.js to use real API');
console.log('Get your API key at: https://soundcloud.com/you/apps');
