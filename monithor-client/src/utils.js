export function timeAgo (timestamp, now = new Date()) {
  const seconds = Math.floor((now - timestamp) / 1000)
  const units = [
    [31536000, 'year'],
    [2592000, 'month'],
    [86400, 'day'],
    [3600, 'hour'],
    [60, 'min']
  ]
  for (const [size, name] of units) {
    const interval = Math.floor(seconds / size)
    if (interval > 0) {
      return interval + ' ' + name
    }
  }
  return seconds + ' sec'
}
