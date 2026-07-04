const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  appVersion:  '2.2.6',
  getApiToken: () => ipcRenderer.invoke('get-api-token'),
  saveCSV:     (filename, content) => ipcRenderer.invoke('save-csv', { filename, content }),
  saveJSON:    (filename, content) => ipcRenderer.invoke('save-json', { filename, content }),
});