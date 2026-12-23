const monthYear = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' })

export function formatMonth(date?: string) {
  return date ? monthYear.format(new Date(date)) : ''
}

export function formatRange(start: string, end?: string) {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`
}

export function formatDuration(start: string, end?: string) {
  const s = new Date(start)
  const e = end ? new Date(end) : new Date()
  const months = Math.max(
    1,
    (e.getUTCFullYear() - s.getUTCFullYear()) * 12 + (e.getUTCMonth() - s.getUTCMonth()) + 1,
  )
  const years = Math.floor(months / 12)
  const rem = months % 12
  return [years && `${years} yr${years > 1 ? 's' : ''}`, rem && `${rem} mo`].filter(Boolean).join(' ')
}

export function isExpired(date?: string) {
  return date ? new Date(date).getTime() < Date.now() : false
}
