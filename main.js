const { app, BrowserWindow, ipcMain, globalShortcut } = require('electron');
const path = require('path');
const fs = require('fs');

const configPath = path.join(app.getPath('userData'), 'config.json');

function readConfig() {
    try {
        if (fs.existsSync(configPath)) {
            const data = fs.readFileSync(configPath, 'utf-8');
            return JSON.parse(data);
        }
    } catch (e) {
        console.error("Fehler beim Lesen der Config:", e);
    }
    return { themeColor: 'red' }; 
}

function createWindow() {
    const win = new BrowserWindow({
        width: 1280,
        height: 800,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true,
            devTools: false // 1. RIEGEL: Schaltet die DevTools-API für dieses Fenster ab
        }
    });

    win.loadFile('index.html');

    // Sicherheits-Add-on: Falls die DevTools im Hintergrund aufgehen, sofort schließen
    win.webContents.on('developer-tools-opened', () => {
        win.webContents.closeDevTools();
    });

    // Sobald das Wiki fertig geladen ist, wecken wir das Design auf
    win.webContents.on('did-finish-load', () => {
        const savedColor = readConfig().themeColor;

        win.webContents.executeJavaScript(`
            setTimeout(() => {
                const targetSwatch = document.querySelector('.theme-swatch[data-theme="${savedColor}"], .theme-swatch[data-color="${savedColor}"]');
                if (targetSwatch) {
                    targetSwatch.click();
                }
            }, 50);
        `).catch(err => console.error("Fehler beim automatischen Farb-Klick:", err));
    });
}

// IPC-Kanäle
ipcMain.handle('get-theme-color', () => {
    return readConfig().themeColor;
});

ipcMain.on('save-theme-color', (event, color) => {
    const config = readConfig();
    config.themeColor = color;
    try {
        fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
    } catch (e) {
        console.error("Fehler beim Schreiben der Config:", e);
    }
});

app.whenReady().then(() => {
    createWindow();

    // 2. RIEGEL: Tastenkombinationen für DevTools systemweit abfangen und blockieren
    globalShortcut.register('CommandOrControl+Shift+I', () => {
        return false; // Tut einfach gar nichts
    });
    globalShortcut.register('F12', () => {
        return false; 
    });
    globalShortcut.register('CommandOrControl+Shift+C', () => {
        return false; 
    });

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

// Tastenkombinationen beim Schließen der App wieder freigeben
app.on('will-quit', () => {
    globalShortcut.unregisterAll();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
