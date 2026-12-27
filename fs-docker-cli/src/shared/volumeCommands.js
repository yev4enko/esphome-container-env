export function validateVolume({ name = '', driver = '' }) {
    const errors = []
    if (!name.trim()) errors.push('Enter a volume name in General.')
    if (!driver.trim()) errors.push('Enter a storage driver in General.')
    return errors
}

export function volumePairs(rows = []) {
    return rows
        .map(({ key, value }) => ({ key: key.trim(), value: value.trim() }))
        .filter(({ key, value }) => key || value)
}

export function volumeCreateArgs({ name, driver, options, labels }) {
    const args = ['volume', 'create', '--driver', driver.trim()]
    for (const { key, value } of volumePairs(options)) {
        args.push('--opt', `${key}=${value}`)
    }
    for (const { key, value } of volumePairs(labels)) {
        args.push('--label', `${key}=${value}`)
    }
    return [...args, '--', name.trim()]
}
