import { imageReference } from './imageCommands.js'

const options = {
    name: 'name', platform: 'platform', pullPolicy: 'pull',
    entrypoint: 'entrypoint', workingDir: 'workdir', stopSignal: 'stop-signal', stopTimeout: 'stop-timeout',
    network: 'network', hostname: 'hostname', domainname: 'domainname', ipv4: 'ip', ipv6: 'ip6', macAddress: 'mac-address',
    cpus: 'cpus', cpuShares: 'cpu-shares', cpuSet: 'cpuset-cpus', cpuPeriod: 'cpu-period', cpuQuota: 'cpu-quota',
    memory: 'memory', memoryReservation: 'memory-reservation', memorySwap: 'memory-swap',
    shmSize: 'shm-size', pidsLimit: 'pids-limit', gpus: 'gpus',
    healthCmd: 'health-cmd', healthInterval: 'health-interval', healthTimeout: 'health-timeout',
    healthRetries: 'health-retries', healthStartPeriod: 'health-start-period', healthStartInterval: 'health-start-interval',
    logDriver: 'log-driver', user: 'user', pid: 'pid', ipc: 'ipc', uts: 'uts', userns: 'userns'
}

const defaultSelects = new Set(['platform', 'stopSignal', 'network', 'logDriver', 'pid', 'ipc', 'uts', 'userns'])

const switches = {
    interactive: 'interactive', tty: 'tty', autoRemove: 'rm', init: 'init', publishAll: 'publish-all',
    oomKillDisable: 'oom-kill-disable', noHealthcheck: 'no-healthcheck', privileged: 'privileged', readOnly: 'read-only'
}

const listOptions = {
    envFiles: ['env-file', 'file'], dns: ['dns', 'address'], dnsSearch: ['dns-search', 'domain'],
    dnsOptions: ['dns-option', 'option'], networkAliases: ['network-alias', 'alias'],
    groups: ['group-add', 'group'], capAdd: ['cap-add', 'capability'], capDrop: ['cap-drop', 'capability'],
    securityOptions: ['security-opt', 'option']
}

const pairs = { labels: 'label', environment: 'env', logOptions: 'log-opt', sysctls: 'sysctl' }

const rowDefaults = ['protocol', 'type', 'permissions', 'readOnly']

export function containerRows(rows = []) {
    const result = []
    for (const row of rows) {
        const trimmed = {}
        for (const [key, value] of Object.entries(row)) {
            trimmed[key] = typeof value === 'string' ? value.trim() : value
        }
        if (Object.keys(trimmed).some(key => !rowDefaults.includes(key) && trimmed[key])) result.push(trimmed)
    }
    return result
}

function mountArg({ type, source, target, readOnly }) {
    // Docker parses each --mount value as a CSV record.
    const fields = [`type=${type}`]
    if (source) fields.push(`source=${source}`)
    fields.push(`target=${target}`)
    if (readOnly) fields.push('readonly')
    return fields.map(field => /[,"\n]/.test(field) ? '"' + field.replaceAll('"', '""') + '"' : field).join(',')
}

function publishArg({ hostIP = "", hostPort = "", containerPort, protocol = "tcp" }) {
    const ip = hostIP.includes(':') && !hostIP.startsWith('[') ? `[${hostIP}]` : hostIP
    const host = (ip ? ip + ':' : '') + (ip || hostPort ? hostPort + ':' : '')
    return `${host}${containerPort}/${protocol}`
}

export function containerCreateArgs(form) {
    const args = ['container', 'create']
    for (const [key, flag] of Object.entries(options)) {
        const value = String(form[key] ?? '').trim()
        if (value === 'DEFAULT' && defaultSelects.has(key)) continue
        if (value) args.push('--' + flag, value)
    }
    for (const [key, flag] of Object.entries(switches)) {
        if (form[key]) args.push('--' + flag)
    }
    for (const [key, [flag, field]] of Object.entries(listOptions)) {
        for (const row of containerRows(form[key])) args.push('--' + flag, row[field])
    }
    for (const [field, flag] of Object.entries(pairs)) {
        for (const { key, value } of containerRows(form[field])) args.push('--' + flag, `${key}=${value}`)
    }

    for (const row of containerRows(form.ports)) args.push('--publish', publishArg(row))
    for (const { port, protocol = 'tcp' } of containerRows(form.expose)) args.push('--expose', port + '/' + protocol)
    for (const mount of containerRows(form.mounts)) args.push('--mount', mountArg(mount))
    for (const { container, readOnly } of containerRows(form.volumesFrom)) {
        args.push('--volumes-from', container + (readOnly ? ':ro' : ''))
    }
    for (const { target, size, mode } of containerRows(form.tmpfs)) {
        const opts = [size && 'size=' + size, mode && 'mode=' + mode].filter(Boolean)
        args.push('--tmpfs', target + (opts.length ? ':' + opts.join(',') : ''))
    }
    for (const { hostname, address } of containerRows(form.extraHosts)) args.push('--add-host', hostname + ':' + address)
    for (const { source, target, permissions = 'rwm' } of containerRows(form.devices)) {
        args.push('--device', [source, target || source, permissions].join(':'))
    }
    for (const { name, soft, hard } of containerRows(form.ulimits)) args.push('--ulimit', `${name}=${soft}:${hard}`)
    if (form.noNewPrivileges) args.push('--security-opt', 'no-new-privileges')
    if (form.restartPolicy && form.restartPolicy !== 'no') {
        args.push('--restart', form.restartPolicy + (form.maxRetries ? ':' + form.maxRetries : ''))
    }

    args.push('--', imageReference(form))
    if (form.command?.trim()) args.push(form.command.trim())
    for (const { value } of form.arguments ?? []) args.push(value)
    return args
}
