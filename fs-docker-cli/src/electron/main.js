import { ipcMain, app, BrowserWindow } from "electron"
import {
    deStop,
    deStatus,
    deStart,
    systemDynamic,
    systemStatic,
    dockerList,
    dockerPull,
    dockerBuild,
    dockerLoad,
    dockerVolumeCreate,
    dockerContainerCreate,
    dcStats,
    dcStart,
    dcStop,
    dcRestart,
    dcPrune,
    dcRemove,
    dcForceRemove,
    dcKill,
    dcUnpause,
    dcPause,
    dcRename,
    diInspect,
    diPrune,
    diRemove,
    diForceRemove,
    dvCreate,
    dvInspect,
    dvPrune,
    dvRemove
} from "./ipc.js"

const createWindow = () => {

    const window = new BrowserWindow({
        devTools: true,
        height: 800,
        width: 1200,
        webPreferences: {
            preload: "/home/yevchenko/repos/esphome-container-env/fs-docker-cli/src/electron/preload.mjs",
            contextIsolation: true,
            sandbox: false,
            nodeIntegration: false
        }
    })

    window.webContents.openDevTools();
    window.loadURL("http://localhost:5173/")
}

app.on("ready", () => {
    // system 

    ipcMain.handle("system:static", async () => {
        return await systemStatic();
    });
    ipcMain.handle("system:dynamic", async () => {
        return await systemDynamic();
    });
    ipcMain.handle("docker:pull", (_, form) => dockerPull(form))
    ipcMain.handle("docker:build", (_, form) => dockerBuild(form))
    ipcMain.handle("docker:load", (_, form) => dockerLoad(form))

    ipcMain.handle("docker:containerCreate", (_, form) => dockerContainerCreate(form))
    ipcMain.handle("docker:volumeCreate", (_, form) => dockerVolumeCreate(form))

    // docker engine
    ipcMain.handle("dockerEngine:status", async () => {
        return await deStatus();
    });
    ipcMain.handle("dockerEngine:stop", async () => {
        return await deStop();
    });
    ipcMain.handle("dockerEngine:start", async () => {
        return await deStart();
    });


    // containers
    ipcMain.handle("dockerContainer:stats", async (_, name) => {
        return await dcStats(name);
    });


    ipcMain.handle("dockerContainer:information", async () => {
        return await dockerList({ container: true });
    });
    ipcMain.handle("dockerContainer:start", async (_, name) => {
        return await dcStart(name);
    });
    ipcMain.handle("dockerContainer:stop", async (_, name) => {
        return await dcStop(name);
    });
    ipcMain.handle("dockerContainer:restart", async (_, name) => {
        return await dcRestart(name);
    });
    ipcMain.handle("dockerContainer:prune", async () => {
        return await dcPrune();
    });
    ipcMain.handle("dockerContainer:remove", async (_, name) => {
        return await dcRemove(name);
    });
    ipcMain.handle("dockerContainer:forceRemove", async (_, name) => {
        return await dcForceRemove(name);
    });
    ipcMain.handle("dockerContainer:kill", async (_, name) => {
        return await dcKill(name);
    });
    ipcMain.handle("dockerContainer:unpause", async (_, name) => {
        return await dcUnpause(name);
    });
    ipcMain.handle("dockerContainer:pause", async (_, name) => {
        return await dcPause(name);
    });
    ipcMain.handle("dockerContainer:rename", async (_, name, newName) => {
        return await dcRename(name, newName);
    });

    ipcMain.handle("dockerImage:information", async () => {
        return await dockerList({ image: true });
    });
    ipcMain.handle("dockerImage:inspect", async (_, name) => {
        return await diInspect(name);
    });
    ipcMain.handle("dockerImage:prune", async () => {
        return await diPrune();
    });
    ipcMain.handle("dockerImage:remove", async (_, name) => {
        return await diRemove(name);
    });
    ipcMain.handle("dockerImage:forceRemove", async (_, name) => {
        return await diForceRemove(name);
    });

    ipcMain.handle("dockerVolume:information", async () => {
        return await dockerList({ volume: true });
    });
    ipcMain.handle("dockerVolume:create", async (_, name) => {
        return await dvCreate(name);
    });
    ipcMain.handle("dockerVolume:inspect", async (_, name) => {
        return await dvInspect(name);
    });
    ipcMain.handle("dockerVolume:prune", async () => {
        return await dvPrune();
    });
    ipcMain.handle("dockerVolume:remove", async (_, name) => {
        return await dvRemove(name);
    });

    //flagged versions
    ipcMain.handle("dockerFlagged:information", async (_, eventObj) => {
        return await dockerList(eventObj)
    })

    createWindow();
})



app.on("window-all-closed", () => {
    app.quit()
})