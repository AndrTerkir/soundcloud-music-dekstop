const { app, BrowserWindow, ipcMain, globalShortcut, Tray, Menu } = require('electron');
const path = require('path');
const DiscordRPC = require('discord-rpc');
const Store = require('electron-store');
const config = require('./config');

const store = new Store();
let mainWindow;
let rpc;
let tray = null;

// Discord RPC setup
const setupDiscordRPC = () => {
    if (!config.app.features.discordRPC) return;

    rpc = new DiscordRPC.Client({ transport: 'ipc' });

    rpc.on('ready', () => {
        console.log('✅ Discord RPC Connected');
        console.log(`Logged in as ${rpc.user.username}`);
    });

    rpc.on('error', (error) => {
        console.error('Discord RPC Error:', error);
    });

    const clientId = config.discord.clientId;
    if (clientId && clientId !== 'YOUR_DISCORD_CLIENT_ID') {
        rpc.login({ clientId }).catch(err => {
            console.error('Failed to connect to Discord:', err);
        });
    } else {
        console.warn('⚠️  Discord Client ID not configured');
    }
};

// Update Discord presence
const updatePresence = (trackInfo) => {
    if (!rpc || !trackInfo) return;

    const activity = {
        details: trackInfo.title,
        state: `by ${trackInfo.artist}`,
        largeImageKey: config.discord.assets.largeImage,
        largeImageText: 'SoundCloud Desktop',
        smallImageKey: trackInfo.isPlaying 
            ? config.discord.assets.playIcon 
            : config.discord.assets.pauseIcon,
        smallImageText: trackInfo.isPlaying ? 'Playing' : 'Paused',
        instance: false
    };

    if (trackInfo.permalink) {
        activity.buttons = [
            {
                label: '🎵 Listen on SoundCloud',
                url: trackInfo.permalink
            }
        ];
    }

    if (trackInfo.isPlaying && trackInfo.duration) {
        const endTimestamp = Date.now() + trackInfo.duration;
        activity.endTimestamp = endTimestamp;
    }

    rpc.setActivity(activity).catch(console.error);
};

// Clear Discord presence
const clearPresence = () => {
    if (rpc) {
        rpc.clearActivity().catch(console.error);
    }
};

// Create system tray
const createTray = () => {
    if (!config.app.features.trayIcon) return;

    const iconPath = path.join(__dirname, 'assets', 'icon.png');
    tray = new Tray(iconPath);

    const contextMenu = Menu.buildFromTemplate([
        {
            label: 'Show App',
            click: () => {
                mainWindow.show();
            }
        },
        {
            label: 'Play/Pause',
            click: () => {
                mainWindow.webContents.send('media-control', 'playpause');
            }
        },
        {
            label: 'Next Track',
            click: () => {
                mainWindow.webContents.send('media-control', 'next');
            }
        },
        {
            label: 'Previous Track',
            click: () => {
                mainWindow.webContents.send('media-control', 'previous');
            }
        },
        { type: 'separator' },
        {
            label: 'Quit',
            click: () => {
                app.quit();
            }
        }
    ]);

    tray.setContextMenu(contextMenu);
    tray.setToolTip('SoundCloud Desktop');

    tray.on('double-click', () => {
        mainWindow.show();
    });
};

// Register global shortcuts
const registerMediaKeys = () => {
    if (!config.app.features.mediaKeys) return;

    // Play/Pause
    globalShortcut.register('MediaPlayPause', () => {
        mainWindow.webContents.send('media-control', 'playpause');
    });

    // Next track
    globalShortcut.register('MediaNextTrack', () => {
        mainWindow.webContents.send('media-control', 'next');
    });

    // Previous track
    globalShortcut.register('MediaPreviousTrack', () => {
        mainWindow.webContents.send('media-control', 'previous');
    });

    // Stop
    globalShortcut.register('MediaStop', () => {
        mainWindow.webContents.send('media-control', 'stop');
    });

    console.log('✅ Media keys registered');
};

function createWindow() {
    const windowConfig = config.app.window;

    mainWindow = new BrowserWindow({
        width: windowConfig.width,
        height: windowConfig.height,
        minWidth: windowConfig.minWidth,
        minHeight: windowConfig.minHeight,
        backgroundColor: '#0f0f0f',
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
            webSecurity: false
        },
        frame: false,
        titleBarStyle: 'hidden',
        icon: path.join(__dirname, 'assets', 'icon.png'),
        show: false // Don't show until ready
    });

    mainWindow.loadFile('index.html');

    // Show window when ready
    mainWindow.once('ready-to-show', () => {
        mainWindow.show();
    });

    // Setup Discord RPC
    setupDiscordRPC();

    // Create system tray
    createTray();

    // Register media keys
    registerMediaKeys();

    // IPC handlers
    ipcMain.on('update-presence', (event, trackInfo) => {
        updatePresence(trackInfo);
    });

    ipcMain.on('clear-presence', () => {
        clearPresence();
    });

    ipcMain.on('window-minimize', () => {
        mainWindow.minimize();
    });

    ipcMain.on('window-maximize', () => {
        if (mainWindow.isMaximized()) {
            mainWindow.unmaximize();
        } else {
            mainWindow.maximize();
        }
    });

    ipcMain.on('window-close', () => {
        if (config.app.features.trayIcon) {
            mainWindow.hide();
        } else {
            mainWindow.close();
        }
    });

    // Save window state
    mainWindow.on('close', (e) => {
        if (config.app.features.trayIcon && !app.isQuitting) {
            e.preventDefault();
            mainWindow.hide();
        }
    });

    mainWindow.on('closed', () => {
        if (rpc) {
            rpc.destroy();
        }
        mainWindow = null;
    });

    // Development tools
    if (process.env.NODE_ENV === 'development') {
        mainWindow.webContents.openDevTools();
    }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});

app.on('before-quit', () => {
    app.isQuitting = true;
});

app.on('will-quit', () => {
    // Unregister all shortcuts
    globalShortcut.unregisterAll();

    // Cleanup Discord RPC
    if (rpc) {
        rpc.destroy();
    }
});

// Handle errors
process.on('uncaughtException', (error) => {
    console.error('Uncaught Exception:', error);
});

process.on('unhandledRejection', (error) => {
    console.error('Unhandled Rejection:', error);
});

console.log('🎵 SoundCloud Desktop starting...');
