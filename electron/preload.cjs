const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('qlayoDesktop', {
  saveProject: (content, suggestedName, token) => ipcRenderer.invoke('project:save', { content, suggestedName, token }),
});
