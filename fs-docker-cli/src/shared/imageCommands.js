function option(args, name, value) {
    if (value && value !== 'DEFAULT') args.push(name, value)
}

export function imageReference({ registry = '', image = '', tag = '', allTags = false }) {
    let name = image.trim()
    if (!name) return ''

    const prefix = registry.trim().replace(/\/+$/, '')
    if (prefix && !name.startsWith(prefix + '/')) name = prefix + '/' + name
    if (name.includes('@')) return name

    // A colon before the last slash belongs to the registry port.
    const colon = name.lastIndexOf(':')
    if (colon > name.lastIndexOf('/')) return allTags ? name.slice(0, colon) : name
    return allTags ? name : name + ':' + (tag.trim() || 'latest')
}

export function pullArgs(form) {
    const args = ['image', 'pull']
    option(args, '--platform', form.platform)
    if (form.allTags) args.push('--all-tags')
    if (form.quiet) args.push('--quiet')
    const image = imageReference(form)
    if (image) args.push('--', image)
    return args
}

export function buildArgs(form) {
    const args = ['image', 'build']
    for (const tag of [form, ...(form.additionalTags ?? [])]) {
        const name = imageReference(tag)
        if (name) args.push('--tag', name)
    }
    option(args, '--file', form.dockerfile)
    option(args, '--target', form.target?.trim())
    option(args, '--builder', form.builder)
    option(args, '--network', form.network)
    option(args, '--platform', form.platform)
    for (const [rows, flag] of [[form.buildArgs, '--build-arg'], [form.labels, '--label']]) {
        for (const row of rows ?? []) {
            const key = row.key.trim()
            const value = row.value.trim()
            if (key || value) args.push(flag, `${key}=${value}`)
        }
    }
    if (form.noCache) args.push('--no-cache')
    if (form.pull) args.push('--pull')
    if (form.quiet) args.push('--quiet')
    if (form.load) args.push('--load')
    if (form.context) args.push('--', form.context)
    return args
}

export function loadArgs(form) {
    const args = ['image', 'load']
    if (form.quiet) args.push('--quiet')
    args.push('--input')
    if (form.archive) args.push(form.archive)
    return args
}

export function preview(args) {
    return ['docker', ...args].map(arg =>
        /^[\w./:@=+-]+$/.test(arg) ? arg : "'" + arg.replaceAll("'", "'\\''") + "'"
    ).join(' ')
}
