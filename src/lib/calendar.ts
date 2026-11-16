/**
 * Shared Google Calendar URL generation and business day calculations for KaoinAI.
 * Zero-dependency, client-side calendar appointment link builder.
 */

export interface BusinessDay {
  label: string
  dateStr: string
  displayDate: string
  isTomorrow: boolean
}

export interface TimeSlot {
  time: string
  label: string
  hour: number
  min: number
}

export interface SessionDuration {
  minutes: number
  title: string
  description: string
  recommended?: boolean
}

export function getUpcomingBusinessDays(count = 5): BusinessDay[] {
  const days: BusinessDay[] = []
  const current = new Date()
  let added = 0
  let dayOffset = 1

  while (added < count && dayOffset < 20) {
    const nextDate = new Date(current)
    nextDate.setDate(current.getDate() + dayOffset)
    const dayOfWeek = nextDate.getDay() // 0 = Sun, 6 = Sat

    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      const year = nextDate.getFullYear()
      const month = String(nextDate.getMonth() + 1).padStart(2, '0')
      const day = String(nextDate.getDate()).padStart(2, '0')
      const dateStr = `${year}-${month}-${day}`

      const weekdayName = nextDate.toLocaleDateString('en-US', { weekday: 'short' })
      const monthDay = nextDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
      const fullDate = nextDate.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })

      days.push({
        label: dayOffset === 1 ? `Tomorrow (${weekdayName}, ${monthDay})` : `${weekdayName}, ${monthDay}`,
        dateStr,
        displayDate: fullDate,
        isTomorrow: dayOffset === 1,
      })
      added++
    }
    dayOffset++
  }
  return days
}

export const TIME_SLOTS: TimeSlot[] = [
  { time: '10:00', label: '10:00 AM SGT', hour: 10, min: 0 },
  { time: '11:30', label: '11:30 AM SGT', hour: 11, min: 30 },
  { time: '14:00', label: '02:00 PM SGT', hour: 14, min: 0 },
  { time: '15:30', label: '03:30 PM SGT', hour: 15, min: 30 },
  { time: '16:30', label: '04:30 PM SGT', hour: 16, min: 30 },
]

export const SESSION_DURATIONS: SessionDuration[] = [
  {
    minutes: 15,
    title: '15-min Quick Q&A',
    description: 'Rapid alignment on compliance goals & architecture fit.',
  },
  {
    minutes: 30,
    title: '30-min Technical Demo',
    description: 'Live walkthrough of zero-ingestion PII scanning & RoPA automation.',
    recommended: true,
  },
  {
    minutes: 45,
    title: '45-min Enterprise Deep Dive',
    description: 'Detailed scope for ERP integrations, multi-jurisdiction PDPA, or custom audit rules.',
  },
]

export function generateGoogleCalendarUrl({
  title,
  details,
  date,
  time,
  durationMinutes,
}: {
  title: string
  details: string
  date: string
  time: string
  durationMinutes: number
}): string {
  const [year, month, day] = date.split('-').map(Number)
  const [hours, minutes] = time.split(':').map(Number)

  // Singapore is UTC+8
  const startUtc = new Date(Date.UTC(year, month - 1, day, hours - 8, minutes, 0))
  const endUtc = new Date(startUtc.getTime() + durationMinutes * 60000)

  const toCompactIso = (d: Date) => {
    return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
  }

  const startIso = toCompactIso(startUtc)
  const endIso = toCompactIso(endUtc)

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${startIso}/${endIso}`,
    details: details,
    location: 'Google Meet / Virtual Video Call',
    add: 'consultant@kaoinai.com',
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}
