const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('nagarMitraDesktop', {
  isElectron: true,
  platform: process.platform,
  versions: {
    electron: process.versions.electron,
  },
});
