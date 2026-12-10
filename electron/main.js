import { app, BrowserWindow } from "electron";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function createWindow() {
    const win = new BrowserWindow({
        width: 1920,
        height: 1080,
    });

    win.loadFile(path.join(__dirname, "../web-dist/index.html"));
}

app.whenReady().then(createWindow);