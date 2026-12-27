import { exec, execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { pullArgs, buildArgs, loadArgs } from '../shared/imageCommands.js'
import { containerCreateArgs } from '../shared/containerCommands.js'
import { validateVolume, volumeCreateArgs } from '../shared/volumeCommands.js'
import system from 'systeminformation'

const execute = promisify(execFile)

async function docker(...args) {
    const { stdout } = await execute('docker', args)
    return stdout.trim()
}

export async function dockerPull(form) {
    return docker(...pullArgs(form))
}

export async function dockerBuild(form) {
    return docker(...buildArgs(form))
}

export async function dockerLoad(form) {
    return docker(...loadArgs(form))
}

export async function dockerList(flag = {}) {
    const resource = Object.keys(flag).find(key => flag[key] === true)

    if (!['container', 'image', 'volume', 'compose', 'buildx'].includes(resource)) {
        throw new Error('Unknown Docker resource')
    }
    const options = ['volume', 'buildx'].includes(resource) ? [] : ['-a']
    const output = await docker(resource, 'ls', ...options, '--format', 'json')


    if (!output) return []
    if (output.startsWith('[')) return JSON.parse(output)
    return output.startsWith('[') ? JSON.parse(output) : output.split(/\r?\n/)
        .filter(line => line.trim())
        .map(line => JSON.parse(line))
}

export async function deStatus() {

    return new Promise((resolve, reject) => {
        exec(`systemctl is-active docker`, (error, stdout) => {
            if (error && error.code !== 3) {
                console.log(`isDERunning error-status: ${error.status}`)
                return reject(error)
            }
            resolve(stdout.trim() === "active")
        }
        )
    })
}

export async function deStart() {
    return new Promise((resolve, reject) => {
        exec("systemctl start docker", (error) => {
            if (error) {
                // console.log(`startDE error-status: ${error.status}`)
                return reject(error)
            }
            resolve(true)
        }
        )
    })
}

export async function deStop() {
    return new Promise((resolve, reject) => {
        exec("systemctl stop docker", (error) => {
            if (error) {
                // console.log(`stopDE error-status: ${error.status}`)
                return reject(error)
            }
            resolve(true)
        }
        )
    })
}

export async function dockerContainerCreate(form) {
    return docker(...containerCreateArgs(form))
}

export async function dcStats(name) {
    const output = await docker('container', 'stats', '--no-stream', '-a', '--format', 'json', '--', name)
    return JSON.parse(output)
}

export async function dcStart(name) {
    await docker('container', 'start', '--', name)
    return true
}

export async function dcStop(name) {
    await docker('container', 'stop', '--', name)
    return true
}

export async function dcRestart(name) {
    await docker('container', 'restart', '--', name)
    return true
}

export async function dcPrune() {
    await docker('container', 'prune', '-f')
    return true
}

export async function dcRemove(name) {
    await docker('container', 'rm', '--', name)
    return true
}

export async function dcForceRemove(name) {
    await docker('container', 'rm', '-f', '--', name)
    return true
}

export async function dcKill(name) {
    await docker('container', 'kill', '--', name)
    return true
}

export async function dcUnpause(name) {
    await docker('container', 'unpause', '--', name)
    return true
}

export async function dcPause(name) {
    await docker('container', 'pause', '--', name)
    return true
}

export async function dcRename(name, newName) {
    if (!newName) throw new Error('A new container name is required')
    await docker('container', 'rename', '--', name, newName)
    return true
}

export async function diInspect(name) {
    return JSON.parse(await docker('image', 'inspect', '--', name))
}

export async function diPrune() {
    await docker('image', 'prune', '-f')
    return true
}

export async function diRemove(name) {
    await docker('image', 'rm', '--', name)
    return true
}

export async function diForceRemove(name) {
    await docker('image', 'rm', '-f', '--', name)
    return true
}

export async function dockerVolumeCreate(form) {
    const errors = validateVolume(form)
    if (errors.length) throw new Error(errors.join('\n'))
    return docker(...volumeCreateArgs(form))
}

export async function dvCreate(name) {
    return await docker('volume', 'create', '--', name)
}

export async function dvInspect(name) {
    return JSON.parse(await docker('volume', 'inspect', '--', name))
}

export async function dvPrune() {
    await docker('volume', 'prune', '-f')
    return true
}

export async function dvRemove(name) {
    await docker('volume', 'rm', '--', name)
    return true
}

export async function systemStatic() {

    return new Promise((res) => {
        const staticRefresher = {
            system: 'manufacturer, model, virtual',
            osInfo: 'platform, distro, release, kernel, arch, hostname',
            cpu: 'manufacturer, brand, virtualization, speed, cores, physicalCores',
        }
        res(system.get(staticRefresher))
    })
}

export async function systemDynamic() {
    return new Promise((res) => {
        const dynamicRefresher = {
            mem: 'total, free, used',
            cpuTemperature: 'main',
            currentLoad: 'currentload',
            fullLoad: '*'
        }
        res(system.get(dynamicRefresher))
    })
}
