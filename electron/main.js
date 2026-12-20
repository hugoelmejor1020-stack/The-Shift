const { app, BrowserWindow, globalShortcut } = require("electron");
const path = require("path");
app.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required");
function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 720, backgroundColor: "#000000",
    autoHideMenuBar: true, title: "The Shift - Night Protocol",
    webPreferences: { contextIsolation: true }
  });
  win.setMenu(null);
  win.loadFile(path.join(__dirname, "..", "www", "index.html"));
  win.webContents.on("before-input-event", (e, i) => {
    if (i.type === "keyDown" && i.key === "F11") { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
}
app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
