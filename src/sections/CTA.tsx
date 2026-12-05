import { useState } from 'react'
import { ArrowRight, CheckCircle2, FileText, Download, Server, Cloud } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { trackEvent } from '@/lib/analytics'

export default function CTA() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [primaryDatabase, setPrimaryDatabase] = useState('')
  const [deploymentType, setDeploymentType] = useState<'onprem' | 'cloud'>('onprem')
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState(false)
  const [loading, setLoading] = useState(false)
  const [refId, setRefId] = useState('')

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
            Audit-ready data governance, without your data leaving your VPC.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            14-day pilot: on-premises / private VPC only, no credit card, zero data egress. Managed Cloud: a paid plan, or $0 as a{' '}
            <a href="#pricing" className="underline text-purple-700 dark:text-purple-400">
              founding customer
            </a>
            .
          </p>
        </div>

        {submitted ? (
          <div className="bg-card text-card-foreground rounded-2xl p-6 sm:p-8 border border-emerald-500/40 shadow-sm text-left space-y-3 max-w-xl mx-auto">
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
            <p className="text-xs text-muted-foreground leading-relaxed">
              Next step: our engineering team responds within 2 working days with VPC or on-premises onboarding instructions.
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
                <span>On-Premises / Private VPC (14-Day Pilot)</span>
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
                <span>Managed Cloud (Paid / Cohort)</span>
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
                <Label htmlFor="pilot-db">Primary database</Label>
                <Input
                  id="pilot-db"
                  type="text"
                  value={primaryDatabase}
                  onChange={(e) => setPrimaryDatabase(e.target.value)}
                  placeholder="e.g. PostgreSQL, Snowflake"
                />
              </div>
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
                      ? 'Start 14-day pilot'
                      : 'Inquire Managed Cloud'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Setup instructions sent by our engineering team within 2 working days. In your own VPC or on-premises — no credit card required.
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
            <span>Not ready for a pilot? Download the 2026 Singapore SME Data Governance &amp; PDPA Checklist — no sign-in</span>
            <Download className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </section>
  )
}
