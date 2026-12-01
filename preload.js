const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    getThemeColor: () => ipcRenderer.invoke('get-theme-color'),
    saveThemeColor: (color) => ipcRenderer.send('save-theme-color', color)
});
