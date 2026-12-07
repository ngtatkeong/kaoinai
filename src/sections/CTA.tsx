import { useState, useMemo } from 'react'
import { ArrowRight, CheckCircle2, FileText, Download, Server, Cloud, Calendar, Clock, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { trackEvent } from '@/lib/analytics'
import { getUpcomingBusinessDays, TIME_SLOTS, generateGoogleCalendarUrl } from '@/lib/calendar'

export default function CTA() {
  const businessDays = useMemo(() => getUpcomingBusinessDays(5), [])
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [primaryDatabase, setPrimaryDatabase] = useState('')
  const [deploymentType, setDeploymentType] = useState<'onprem' | 'cloud'>('onprem')
  const [scheduleKickoff, setScheduleKickoff] = useState(false)
  const [selectedDate, setSelectedDate] = useState<string>(businessDays[0]?.dateStr || '')
  const [selectedTime, setSelectedTime] = useState<string>(TIME_SLOTS[1]?.time || '11:30')
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [refId, setRefId] = useState('')
  const [calendarUrl, setCalendarUrl] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes('@')) return

    setLoading(true)
    setSubmitError(false)
    const generatedRef = `PILOT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
    setRefId(generatedRef)

    try {
      const formData = new FormData()
      formData.append('email', email.trim())
      formData.append('_replyto', email.trim())
      if (name.trim()) formData.append('name', name.trim())
      if (company.trim()) formData.append('company', company.trim())
      if (primaryDatabase.trim()) formData.append('primary_database', primaryDatabase.trim())
      formData.append(
        'deployment_mode',
        deploymentType === 'onprem'
          ? 'On-Premises / Private VPC (14-Day Pilot)'
          : 'Managed Cloud (Paid Plan / Founding Cohort)'
      )
      if (scheduleKickoff && selectedDate && selectedTime) {
        formData.append('preferred_kickoff_date', selectedDate)
        formData.append('preferred_kickoff_time_sgt', selectedTime)
      }
      formData.append('reference_id', generatedRef)
      formData.append(
        '_subject',
        `[${deploymentType === 'onprem' ? '14-Day VPC Pilot' : 'Managed Cloud'}] Request #${generatedRef} from ${email.trim()}`
      )
      formData.append('recipient', 'tk.ng@kaoinai.com')

      const res = await fetch('https://formspree.io/f/xyegdyyj', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) {
        throw new Error('Submission failed')
      }

      if (scheduleKickoff && selectedDate && selectedTime) {
        const chosenDay = businessDays.find((d) => d.dateStr === selectedDate)
        const gcal = generateGoogleCalendarUrl({
          title: `KaoinAI 14-Day Pilot Kickoff: ${company.trim() || email.trim()}`,
          details: [
            `KaoinAI Pilot Arrangement & Setup Kickoff`,
            `Reference ID: ${generatedRef}`,
            `Contact: ${name.trim() || email.trim()} (${email.trim()})`,
            `Deployment: ${deploymentType === 'onprem' ? 'On-Premises / Private VPC' : 'Managed Cloud'}`,
            `Database: ${primaryDatabase.trim() || 'To be confirmed'}`,
            `Scheduled: ${chosenDay?.displayDate || selectedDate} at ${selectedTime} SGT`,
          ].join('\n'),
          date: selectedDate,
          time: selectedTime,
          durationMinutes: 30,
        })
        setCalendarUrl(gcal)
      } else {
        setCalendarUrl('')
      }

      setSubmitted(true)
      trackEvent('submit_lead', {
        email: email.trim(),
        source: 'pilot_cta_form',
        reference_id: generatedRef,
        deployment_mode: deploymentType,
      })
    } catch {
      setSubmitError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="pilot"
      className="relative overflow-hidden py-16 sm:py-24 bg-muted/30 border-b border-border/60 scroll-mt-20"
    >
      <div className="absolute top-20 left-1/3 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none" />
      <span id="cta" className="sr-only" aria-hidden="true" />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            One agreed source of truth, without your customer data leaving your servers.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            14-day private pilot inside your own servers: no credit card, zero data leaves your network. Or apply for a{' '}
            <a href="#pricing" className="underline text-purple-700 dark:text-purple-400">
              Founding ASEAN Partner slot
            </a>
            .
          </p>
        </div>

        {submitted ? (
          <div className="liquid-glass text-card-foreground rounded-2xl p-6 sm:p-8 text-left space-y-4 max-w-xl mx-auto">
            <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400 font-bold text-lg">
              <CheckCircle2 className="w-6 h-6 shrink-0" />
              <span>
                {deploymentType === 'onprem'
                  ? '14-Day Pilot Request Logged'
                  : 'Managed Cloud Request Logged'}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Request recorded for <strong className="text-foreground">{email}</strong>. Reference ID:{' '}
              <code className="font-mono font-bold text-foreground">{refId}</code>
            </p>
            {calendarUrl && (
              <div className="p-3.5 rounded-xl bg-purple-500/10 border border-purple-500/25 space-y-2">
                <p className="text-xs font-semibold text-foreground">
                  Requested kickoff slot: {selectedDate} at {selectedTime} SGT
                </p>
                <Button asChild size="sm" className="gap-1.5 font-semibold">
                  <a href={calendarUrl} target="_blank" rel="noopener noreferrer">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Add Kickoff to Google Calendar</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </Button>
              </div>
            )}
            <div className="p-4 rounded-xl bg-muted/50 border border-border space-y-2 text-xs">
              <div className="font-bold text-foreground">Instant Setup Checklist (Read-Only Inside Your Network)</div>
              <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                <li>Create a read-only database user (<code className="font-mono text-foreground">SELECT ON information_schema</code> only).</li>
                <li>Pull the single-container Docker image inside your server or private VPC.</li>
                <li>Run the 5-minute schema scan — zero customer rows leave your network.</li>
              </ol>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Setup instructions sent immediately. Check your inbox (and spam folder) for your container token and quickstart guide.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setSubmitted(false)
                setEmail('')
                setName('')
                setCompany('')
                setPrimaryDatabase('')
                setCalendarUrl('')
              }}
            >
              Submit another request
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="liquid-glass text-card-foreground rounded-2xl p-6 sm:p-8 text-left space-y-5"
          >
            {/* Deployment Mode Toggle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setDeploymentType('onprem')}
                className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  deploymentType === 'onprem'
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-muted/50 text-foreground border-border hover:bg-muted'
                }`}
              >
                <Server className="w-4 h-4 shrink-0" />
                <span>Inside Your Own Servers (14-Day Pilot)</span>
              </button>
              <button
                type="button"
                onClick={() => setDeploymentType('cloud')}
                className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  deploymentType === 'cloud'
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-muted/50 text-foreground border-border hover:bg-muted'
                }`}
              >
                <Cloud className="w-4 h-4 shrink-0" />
                <span>KaoinAI Managed Cloud</span>
              </button>
            </div>

            {/* 4 Visible-Label Fields (No phone, no credit card) */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="pilot-email">Work email *</Label>
                <Input
                  id="pilot-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="pilot-name">Name</Label>
                <Input
                  id="pilot-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="pilot-company">Company</Label>
                <Input
                  id="pilot-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Company name"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="pilot-db">Main system or database (optional)</Label>
                <Input
                  id="pilot-db"
                  type="text"
                  value={primaryDatabase}
                  onChange={(e) => setPrimaryDatabase(e.target.value)}
                  placeholder="e.g. Odoo, SAP, SQL Server"
                />
              </div>
            </div>

            {/* Optional Kickoff Timeslot Picker */}
            <div className="pt-2 border-t border-border/60 space-y-3">
              <label className="flex items-center gap-2.5 text-xs font-semibold text-foreground cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={scheduleKickoff}
                  onChange={(e) => setScheduleKickoff(e.target.checked)}
                  className="rounded border-border text-purple-600 focus:ring-purple-600 h-4 w-4"
                />
                <Calendar className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>Book a 30-min pilot kickoff timeslot (optional, UTC+8 / ASEAN Time)</span>
              </label>

              {scheduleKickoff && (
                <div className="space-y-3 pt-1">
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                    {businessDays.map((day) => (
                      <button
                        key={day.dateStr}
                        type="button"
                        onClick={() => setSelectedDate(day.dateStr)}
                        className={`p-2 rounded-lg border text-center text-xs transition-colors cursor-pointer ${
                          selectedDate === day.dateStr
                            ? 'border-purple-600 bg-purple-500/15 text-foreground font-semibold ring-1 ring-purple-600'
                            : 'border-border/70 bg-background/50 hover:bg-muted/60 text-muted-foreground'
                        }`}
                      >
                        {day.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1 mr-1">
                      <Clock className="w-3 h-3" /> UTC+8:
                    </span>
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => setSelectedTime(slot.time)}
                        className={`px-3 py-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
                          selectedTime === slot.time
                            ? 'border-purple-600 bg-purple-600 text-white font-semibold'
                            : 'border-border/70 bg-background/50 hover:bg-muted/60 text-foreground'
                        }`}
                      >
                        {slot.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {submitError && (
              <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-foreground space-y-1">
                <p className="font-semibold text-rose-700 dark:text-rose-400">
                  Unable to reach the form endpoint right now.
                </p>
                <p className="text-muted-foreground">
                  Please email{' '}
                  <a href="mailto:hello@kaoinai.com" className="underline text-foreground">
                    hello@kaoinai.com
                  </a>{' '}
                  or message WhatsApp <span className="font-mono">+65 9389 3043</span> directly.
                </p>
              </div>
            )}

            <div className="space-y-2 pt-1">
              <Button
                type="submit"
                size="lg"
                disabled={loading}
                className="w-full gap-2 font-semibold h-11"
              >
                <span>
                  {loading
                    ? 'Submitting...'
                    : deploymentType === 'onprem'
                      ? scheduleKickoff
                        ? 'Start 14-day pilot & reserve kickoff slot'
                        : 'Start 14-day pilot'
                      : scheduleKickoff
                        ? 'Inquire Managed Cloud & reserve kickoff slot'
                        : 'Inquire Managed Cloud'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Setup instructions sent immediately. Runs inside your own servers &mdash; no credit card required.
              </p>
            </div>
          </form>
        )}

        {/* Tertiary Checklist Offer (Wired to actual PDF) */}
        <div className="pt-4">
          <a
            href="/downloads/2026-SME-Data-Governance-PDPA-Checklist.pdf"
            download="2026-SME-Data-Governance-PDPA-Checklist.pdf"
            onClick={() =>
              trackEvent('download_lead_magnet', {
                email: 'ungated_checklist_cta',
                reference_id: 'KAI-UNIV-OP-2026-04',
              })
            }
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-purple-700 dark:text-purple-400 hover:underline"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>Not ready for a pilot? Download the 2026 ASEAN SME Data Governance &amp; Privacy Checklist &mdash; no sign-in</span>
            <Download className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  )
}
