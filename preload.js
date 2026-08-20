const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktop', {
  loadNotes: () => ipcRenderer.invoke('notes:load'),
  saveNotes: (state) => ipcRenderer.invoke('notes:save', state),
  setZoomFactor: (factor) => ipcRenderer.invoke('view:set-zoom', factor),
  minimize: () => ipcRenderer.send('window:minimize'),
  maximize: () => ipcRenderer.send('window:maximize'),
  close: () => ipcRenderer.send('window:close')
});
