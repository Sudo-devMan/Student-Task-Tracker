
export const generateId = (): string => {
    let id: string = '';
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890'
    let len = 16;
    for (let c = 0; c < len; c++) {
        id += chars[Math.floor(Math.random() * chars.length)]
        if (c === 3) {
            id += '-'
        } else if (c === 7) {
            id += '-'
        } else if (c === 11) {
            id += '-'
        }
    }
    return id
}
