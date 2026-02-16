module.exports = {
    // SoundCloud API Configuration
    soundcloud: {
        clientId: process.env.SOUNDCLOUD_CLIENT_ID || 'YOUR_SOUNDCLOUD_CLIENT_ID',
        apiUrl: 'https://api.soundcloud.com',
        
        // Default search parameters
        defaultLimit: 20,
        defaultGenres: ['electronic', 'hip-hop', 'pop', 'rock', 'ambient']
    },

    // Discord RPC Configuration
    discord: {
        clientId: process.env.DISCORD_CLIENT_ID || 'YOUR_DISCORD_CLIENT_ID',
        
        // Rich Presence settings
        updateInterval: 15000, // 15 seconds
        
        // Asset names (must match Discord Developer Portal assets)
        assets: {
            largeImage: 'soundcloud_logo',
            playIcon: 'play',
            pauseIcon: 'pause'
        }
    },

    // Application Settings
    app: {
        // Window settings
        window: {
            width: 1200,
            height: 800,
            minWidth: 800,
            minHeight: 600
        },

        // Audio settings
        audio: {
            defaultVolume: 0.7,
            fadeInDuration: 300,
            fadeOutDuration: 300
        },

        // Cache settings
        cache: {
            maxTracks: 100,
            maxImages: 50
        },

        // Feature flags
        features: {
            discordRPC: true,
            notifications: true,
            mediaKeys: true,
            trayIcon: false
        }
    },

    // UI Settings
    ui: {
        theme: 'dark',
        accentColor: '#ff5500',
        
        // Animation settings
        animations: {
            enabled: true,
            duration: 300
        }
    }
};
