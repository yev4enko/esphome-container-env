import { ipcRenderer, contextBridge, webUtils } from "electron"

contextBridge.exposeInMainWorld("systemAPI", {
    static: () => ipcRenderer.invoke("system:static"),
    dynamic: () => ipcRenderer.invoke("system:dynamic")
})

contextBridge.exposeInMainWorld("dockerAPI", {
    dockerPull: form => ipcRenderer.invoke("docker:pull", form),
    dockerBuild: form => ipcRenderer.invoke("docker:build", form),
    dockerLoad: form => ipcRenderer.invoke("docker:load", form),
    dockerContainerCreate: form => ipcRenderer.invoke("docker:containerCreate", form),
    dockerVolumeCreate: form => ipcRenderer.invoke("docker:volumeCreate", form),
    filePath: file => webUtils.getPathForFile(file),
})

contextBridge.exposeInMainWorld("dockerEngineAPI", {
    status: () => ipcRenderer.invoke("dockerEngine:status"),
    start: () => ipcRenderer.invoke("dockerEngine:start"),
    stop: () => ipcRenderer.invoke("dockerEngine:stop")
})


contextBridge.exposeInMainWorld("dockerContainerAPI", {
    information: () => ipcRenderer.invoke("dockerContainer:information"),
    stats: (name) => ipcRenderer.invoke("dockerContainer:stats", name),
    start: (name) => ipcRenderer.invoke("dockerContainer:start", name),
    stop: (name) => ipcRenderer.invoke("dockerContainer:stop", name),
    restart: (name) => ipcRenderer.invoke("dockerContainer:restart", name),
    prune: () => ipcRenderer.invoke("dockerContainer:prune"),
    remove: (name) => ipcRenderer.invoke("dockerContainer:remove", name),
    forceRemove: (name) => ipcRenderer.invoke("dockerContainer:forceRemove", name),
    kill: (name) => ipcRenderer.invoke("dockerContainer:kill", name),
    unpause: (name) => ipcRenderer.invoke("dockerContainer:unpause", name),
    pause: (name) => ipcRenderer.invoke("dockerContainer:pause", name),
    rename: (name, newName) => ipcRenderer.invoke("dockerContainer:rename", name, newName),
})

contextBridge.exposeInMainWorld("dockerImageAPI", {
    information: () => ipcRenderer.invoke("dockerImage:information"),
    inspect: (name) => ipcRenderer.invoke("dockerImage:inspect", name),
    prune: () => ipcRenderer.invoke("dockerImage:prune"),
    remove: (name) => ipcRenderer.invoke("dockerImage:remove", name),
    forceRemove: (name) => ipcRenderer.invoke("dockerImage:forceRemove", name),
})

contextBridge.exposeInMainWorld("dockerVolumeAPI", {
    information: () => ipcRenderer.invoke("dockerVolume:information"),
    create: (name) => ipcRenderer.invoke("dockerVolume:create", name),
    inspect: (name) => ipcRenderer.invoke("dockerVolume:inspect", name),
    prune: () => ipcRenderer.invoke("dockerVolume:prune"),
    remove: (name) => ipcRenderer.invoke("dockerVolume:remove", name),
})

contextBridge.exposeInMainWorld("dockerFlaggedAPI", {
    information: (eventObj) => ipcRenderer.invoke("dockerFlagged:information", eventObj),
})
