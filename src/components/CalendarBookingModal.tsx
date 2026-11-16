import { useState, useMemo, type FormEvent } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Building2,
  Database,
  Mail,
  User,
} from 'lucide-react'
import {
  getUpcomingBusinessDays,
  TIME_SLOTS,
  SESSION_DURATIONS,
  generateGoogleCalendarUrl,
} from '@/lib/calendar'
import { trackEvent } from '@/lib/analytics'

interface CalendarBookingModalProps {
  isOpen: boolean
  onClose: () => void
  initialEngine?: string
}

const SUPPORTED_ENGINES = [
  'PostgreSQL',
  'Snowflake',
  'BigQuery',
  'Oracle Database',
  'Microsoft SQL Server',
  'AWS Redshift',
]

export function CalendarBookingModal({
  isOpen,
  onClose,
  initialEngine,
}: CalendarBookingModalProps) {
  const businessDays = useMemo(() => getUpcomingBusinessDays(5), [])

  const [selectedDate, setSelectedDate] = useState<string>(businessDays[0]?.dateStr || '')
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[1]?.time || '11:30')
  const [selectedDuration, setSelectedDuration] = useState<number>(30)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [selectedEngines, setSelectedEngines] = useState<string[]>(
    initialEngine ? [initialEngine] : ['PostgreSQL']
  )

  const [isSubmitted, setIsSubmitted] = useState(false)
  const [calendarUrl, setCalendarUrl] = useState('')

  const toggleEngine = (engine: string) => {
    setSelectedEngines((prev) =>
      prev.includes(engine) ? prev.filter((e) => e !== engine) : [...prev, engine]
    )
  }

  const handleBooking = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !selectedDate || !selectedTime) return

    const bookingRef = `KAOIN-${Date.now().toString(36).toUpperCase()}`
    const chosenDay = businessDays.find((d) => d.dateStr === selectedDate)

    const details = [
      `KaoinAI 1-on-1 Architecture Consultation`,
      `Booking Reference: ${bookingRef}`,
      `Contact Name: ${name}`,
      `Work Email: ${email}`,
      `Organization: ${organization || 'Enterprise Evaluation'}`,
      `Primary Database Engines: ${selectedEngines.join(', ') || 'General Ingestion'}`,
      `Scheduled Date: ${chosenDay?.displayDate || selectedDate}`,
      `Scheduled Time: ${selectedTime} SGT (UTC+8)`,
      `Session Focus: Zero-Egress Ingestion, MAS TRM Sec 11/12, and Living Knowledgebase text-to-SQL architecture.`,
    ].join('\n')

    const url = generateGoogleCalendarUrl({
      title: `KaoinAI Architecture Consultation: ${name} (${organization || 'Technical Deep Dive'})`,
      details,
      date: selectedDate,
      time: selectedTime,
      durationMinutes: selectedDuration,
    })

    trackEvent('book_calendar_slot', {
      name,
      email,
      duration: selectedDuration,
      date: selectedDate,
      time: selectedTime,
      ref: bookingRef,
      organization: organization || 'Not specified',
      database_engines: selectedEngines,
    })

    setCalendarUrl(url)
    setIsSubmitted(true)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleReset = () => {
    setIsSubmitted(false)
    setName('')
    setEmail('')
    setOrganization('')
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => (!open ? onClose() : undefined)}>
      <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto p-6 bg-card text-card-foreground border-border/80 shadow-2xl">
        <DialogHeader className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-400">
              <CalendarIcon className="w-4 h-4" />
            </span>
            <Badge variant="outline" className="text-xs uppercase tracking-wide border-purple-500/30 text-purple-600 dark:text-purple-400">
              1-on-1 Technical Consultation
            </Badge>
          </div>
          <DialogTitle className="text-xl sm:text-2xl font-bold tracking-tight">
            Schedule Architecture Consultation
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Direct session with a KaoinAI Enterprise Data Architect. Zero sales pressure—we review query AST overhead, zero-egress boundaries, and Singapore MAS TRM / PDPA compliance.
          </DialogDescription>
        </DialogHeader>

        {isSubmitted ? (
          <div className="py-6 space-y-5 text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">Google Calendar Event Prepared</h3>
              <p className="text-sm text-muted-foreground max-w-md mx-auto">
                A calendar invitation tab has been launched. If your browser blocked popups, click the button below to add this consultation to your calendar.
              </p>
            </div>

            <div className="p-4 rounded-lg bg-muted/60 border border-border/60 text-left text-xs font-mono space-y-1">
              <div><span className="text-muted-foreground">Participant:</span> {name} &lt;{email}&gt;</div>
              <div><span className="text-muted-foreground">Slot:</span> {selectedDate} at {selectedTime} SGT ({selectedDuration} mins)</div>
              <div><span className="text-muted-foreground">Engines:</span> {selectedEngines.join(', ')}</div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Button asChild className="gap-2">
                <a href={calendarUrl} target="_blank" rel="noopener noreferrer">
                  Open Google Calendar
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
              <Button variant="outline" onClick={handleReset}>
                Done
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleBooking} className="space-y-5 pt-2">
            {/* Duration Selector */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Session Duration
              </label>
              <div className="grid grid-cols-3 gap-2">
                {SESSION_DURATIONS.map((session) => (
                  <button
                    key={session.minutes}
                    type="button"
                    onClick={() => setSelectedDuration(session.minutes)}
                    className={`p-2.5 rounded-lg border text-left transition-all ${
                      selectedDuration === session.minutes
                        ? 'border-purple-600 bg-purple-500/10 text-foreground ring-1 ring-purple-600'
                        : 'border-border/70 hover:border-border hover:bg-muted/50 text-muted-foreground'
                    }`}
                  >
                    <div className="font-semibold text-xs text-foreground flex items-center justify-between">
                      {session.minutes} Mins
                      {session.recommended && (
                        <span className="text-[10px] text-purple-600 dark:text-purple-400 uppercase font-mono">
                          Rec
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] leading-tight line-clamp-1 mt-0.5">
                      {session.title}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Date Selection */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <CalendarIcon className="w-3.5 h-3.5" /> Available Business Days (SGT / UTC+8)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {businessDays.map((day) => (
                  <button
                    key={day.dateStr}
                    type="button"
                    onClick={() => setSelectedDate(day.dateStr)}
                    className={`p-2 rounded-lg border text-center transition-all ${
                      selectedDate === day.dateStr
                        ? 'border-purple-600 bg-purple-500/10 text-foreground ring-1 ring-purple-600 font-semibold'
                        : 'border-border/70 hover:border-border hover:bg-muted/50 text-muted-foreground'
                    }`}
                  >
                    <div className="text-xs">{day.label.split(' ')[0]}</div>
                    <div className="text-[11px] opacity-80">{day.label.split(' ')[1] || ''}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Time Slot Selection */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" /> Select Time Slot (SGT)
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    onClick={() => setSelectedTime(slot.time)}
                    className={`py-2 px-1 rounded-lg border text-center text-xs transition-all ${
                      selectedTime === slot.time
                        ? 'border-purple-600 bg-purple-500/10 text-foreground ring-1 ring-purple-600 font-semibold'
                        : 'border-border/70 hover:border-border hover:bg-muted/50 text-muted-foreground'
                    }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            </div>

            {/* Qualification Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-muted-foreground" /> Your Name *
                </label>
                <Input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Tan"
                  className="h-9 text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-foreground flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-muted-foreground" /> Work Email *
                </label>
                <Input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.tan@enterprise.sg"
                  className="h-9 text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-muted-foreground" /> Organization / Company Name
              </label>
              <Input
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="e.g. DBS Bank, Grab, or Government Agency"
                className="h-9 text-sm"
              />
            </div>

            {/* Target Database Engines */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" /> Target Database Engines in Scope
              </label>
              <div className="flex flex-wrap gap-1.5">
                {SUPPORTED_ENGINES.map((engine) => {
                  const isChecked = selectedEngines.includes(engine)
                  return (
                    <button
                      key={engine}
                      type="button"
                      onClick={() => toggleEngine(engine)}
                      className={`text-xs px-2.5 py-1 rounded-md border transition-colors ${
                        isChecked
                          ? 'border-purple-600 bg-purple-500/10 text-foreground font-medium'
                          : 'border-border/60 hover:bg-muted/60 text-muted-foreground'
                      }`}
                    >
                      {engine}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Privacy notice */}
            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-muted/40 border border-border/50 text-[11px] text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>
                Mutual NDA protected. We never share enterprise contact telemetry. Inquiries bound to Singapore PDPA Section 24 standards.
              </span>
            </div>

            {/* Action buttons */}
            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="outline" onClick={onClose} className="h-9 text-sm">
                Cancel
              </Button>
              <Button type="submit" className="h-9 text-sm gap-2">
                Continue to Google Calendar
                <ExternalLink className="w-3.5 h-3.5" />
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default CalendarBookingModal
