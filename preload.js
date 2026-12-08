const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("gdmElectron", {
  post: (endpoint, params, secret) =>
    ipcRenderer.invoke("gd-post", { endpoint, params, secret })
});
