const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1060,
    height: 720,
    minWidth: 420,
    minHeight: 560,
    backgroundColor: "#111b21",
    title: "GDM — by asterixcool123",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile(path.join(__dirname, "www", "index.html"));
}

ipcMain.handle("gd-post", async (_event, { endpoint, params, secret }) => {
  const payload = new URLSearchParams({
    gameVersion: "22",
    binaryVersion: "51",
    dvs: "3",
    secret: secret || "Wmfd2893gb7",
    ...params
  }).toString();

  const res = await fetch(`https://www.boomlings.com/database/${endpoint}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": ""
    },
    body: payload
  });

  return await res.text();
});

app.whenReady().then(createWindow);
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
