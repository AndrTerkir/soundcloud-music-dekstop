const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const DiscordRPC = require('discord-rpc');
const Store = require('electron-store');

const store = new Store();
const clientId = '1473028791797289162'; // Замени на свой Discord Client ID
let mainWindow;
let rpc;

// Discord RPC setup
const setupDiscordRPC = () => {
  rpc = new DiscordRPC.Client({ transport: 'ipc' });

  rpc.on('ready', () => {
    console.log('Discord RPC Connected');
  });

  rpc.login({ clientId }).catch(console.error);
};

// Update Discord presence
const updatePresence = (trackInfo) => {
  if (!rpc || !trackInfo) return;

  rpc.setActivity({
    details: trackInfo.title,
    state: `by ${trackInfo.artist}`,
    largeImageKey: 'soundcloud_logo',
    largeImageText: 'SoundCloud Desktop',
    smallImageKey: trackInfo.isPlaying ? 'play' : 'pause',
    smallImageText: trackInfo.isPlaying ? 'Playing' : 'Paused',
    instance: false,
    buttons: trackInfo.permalink ? [
      {
        label: 'Listen on SoundCloud',
        url: trackInfo.permalink
      }
    ] : undefined
  }).catch(console.error);
};

// Clear Discord presence
const clearPresence = () => {
  if (rpc) {
    rpc.clearActivity().catch(console.error);
  }
};

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    backgroundColor: '#0f0f0f',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webSecurity: false
    },
    frame: false,
    titleBarStyle: 'hidden',
    icon: path.join(__dirname, 'assets', 'icon.png')
  });

  mainWindow.loadFile('index.html');

  // Setup Discord RPC
  setupDiscordRPC();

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
    mainWindow.close();
  });

  mainWindow.on('closed', () => {
    if (rpc) {
      rpc.destroy();
    }
    mainWindow = null;
  });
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

app.on('quit', () => {
  if (rpc) {
    rpc.destroy();
  }
});
