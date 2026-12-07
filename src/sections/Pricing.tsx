import { useState } from 'react'
import { Link } from 'react-router'
import { Check, ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { trackEvent } from '@/lib/analytics'

interface StandardTier {
  name: string
  badge?: string
  monthlyPrice: string
  annualPrice: string
  annualEquivalent: string
  onboardingFee: string
  summary: string
  features: string[]
  highlighted?: boolean
}

const STANDARD_TIERS: StandardTier[] = [
  {
    name: 'Starter',
    badge: 'Essential Clarity',
    monthlyPrice: 'USD $590',
    annualPrice: 'USD $490',
    annualEquivalent: 'USD $5,880/year',
    onboardingFee: 'USD $990',
    summary: 'Managed ASEAN cloud or single-node setup inside your own company servers.',
    features: [
      'Up to 3 connected systems (ERP, POS, or CRM)',
      'Automatic masking of customer IDs, phones & payments',
      'Alerts when IT changes a table or breaks a report',
      'Plain-English business dictionary for your team',
      'Standard technical support',
    ],
  },
  {
    name: 'Growth',
    badge: 'Most Selected / Recommended',
    monthlyPrice: 'USD $1,290',
    annualPrice: 'USD $990',
    annualEquivalent: 'USD $11,880/year',
    onboardingFee: 'USD $1,990',
    summary: 'Full company-wide data dictionary, metric alignment, privacy records & unified customer view.',
    features: [
      'Up to 10 connected systems (2,000+ tables)',
      'Always-ready privacy & audit inventory',
      'End-to-end tracking of where every report number comes from',
      'Unified customer records across outlets & channels',
      'ASEAN PDPA / UU PDP / DPA & GDPR audit exports',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    badge: 'Multi-Country & Custom SLA',
    monthlyPrice: 'USD $3,490',
    annualPrice: 'USD $2,790',
    annualEquivalent: 'USD $33,480/year',
    onboardingFee: 'USD $3,990',
    summary: 'Isolated private-network deployment with custom SLAs and a dedicated data architect.',
    features: [
      'Unlimited connected databases & regional branches',
      'Air-gapped private server or cloud deployment',
      'Dedicated Senior Data Architect onboarding',
      'Contractual uptime SLA up to 99.9% / 99.99%',
      'Custom legacy ERP connectors & strict key isolation',
    ],
  },
]

export default function Pricing() {
  const [billing, setBilling] = useState<'annual' | 'monthly'>('annual')
  const [showFullDetails, setShowFullDetails] = useState(false)

  return (
    <section
      id="pricing"
      className="relative overflow-hidden py-16 sm:py-24 bg-background border-b border-border/60 scroll-mt-20"
    >
      <div className="absolute top-28 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-36 right-1/4 w-80 h-80 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        {/* Heading + Trial Decoder Line */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
            Pricing &amp; Founding Cohort
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Transparent Tiers &amp; Founding Cohort
          </h2>
          <p className="text-sm sm:text-base text-foreground font-medium bg-muted/60 border border-border rounded-xl p-3.5 leading-relaxed">
            14-day private pilot inside your own servers: no credit card, zero data leaves your network. Less than the cost of one junior data analyst&mdash;without 6 months of consulting.
          </p>
          <p className="text-xs text-muted-foreground">
            All prices and onboarding fees below are in USD.
          </p>
        </div>

        {/* BLOCK A — Founding Cohort (Presented Once, Authoritatively) */}
        <div className="rounded-3xl liquid-glass ring-1 ring-purple-500/35 p-6 sm:p-8 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-border/60">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Founding Partner Program • First 3 ASEAN Companies</span>
              </div>
              <h3 className="text-2xl font-extrabold text-foreground">
                Founding ASEAN Partner Cohort (Onboarding Waived)
              </h3>
              <p className="text-sm text-muted-foreground">
                For our first 3 medium-sized ASEAN businesses with 2,000+ tables.
              </p>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
              <Badge variant="outline" className="font-mono text-xs border-purple-500/40 text-purple-700 dark:text-purple-300">
                Cohort Quota: 1 Claimed • 2 Founding Partner Slots Remaining
              </Badge>
              <span className="text-xs text-muted-foreground">
                Closes when 3 partners are signed (standard USD pricing thereafter).
              </span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-muted/40 border border-border/60 space-y-1">
              <span className="font-mono text-xs uppercase text-muted-foreground">What is included</span>
              <p className="text-foreground font-medium">
                Full platform, zero-egress deployment, and onboarding fee (USD $990 / $1,990 / $3,990) waived for the first 3.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-muted/40 border border-border/60 space-y-1">
              <span className="font-mono text-xs uppercase text-muted-foreground">What is asked in return</span>
              <p className="text-foreground font-medium">
                In exchange for product feedback and collaboration (bi-weekly feedback sessions, a reference call, and permission for an anonymised case study).
              </p>
            </div>
            <div className="p-4 rounded-xl bg-muted/40 border border-border/60 flex flex-col justify-between gap-3">
              <div>
                <span className="font-mono text-xs uppercase text-muted-foreground">Next step</span>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Selects the cohort topic on our contact form.
                </p>
              </div>
              <Button asChild size="sm" className="w-full gap-1.5 font-semibold">
                <Link
                  to="/contact?topic=%240%20Founding%20Customer%20Cohort%20(First%203%20Only)"
                  onClick={() => trackEvent('click_cta', { location: 'pricing', label: 'Reserve a $0 founding slot' })}
                >
                  <span>Claim $0 Setup (Waived Onboarding)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* BLOCK B — Standard Pricing (One Price Per Card) */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-foreground">Standard Tiers</h3>
              <p className="text-xs text-muted-foreground">
                Founding cohort: Onboarding fee waived ($0 setup) — see Block A above. Standard onboarding fees apply after the first 3 partners.
              </p>
            </div>

            {/* Billing Toggle */}
            <div className="inline-flex items-center rounded-xl bg-muted p-1 border border-border self-start">
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  billing === 'annual'
                    ? 'bg-background text-foreground shadow-2xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Annual (Save up to 20% + Setup Waived)
              </button>
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  billing === 'monthly'
                    ? 'bg-background text-foreground shadow-2xs'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Month-to-Month
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {STANDARD_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl p-6 flex flex-col justify-between liquid-glass text-card-foreground ${
                  tier.highlighted ? 'ring-2 ring-purple-600/50' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-lg font-bold">{tier.name}</h4>
                    {tier.badge && (
                      <Badge variant="outline" className="text-[10px] font-mono">
                        {tier.badge}
                      </Badge>
                    )}
                  </div>

                  {/* Single Price Per Card */}
                  <div>
                    <div className="text-3xl font-extrabold text-foreground">
                      {billing === 'annual' ? tier.annualPrice : tier.monthlyPrice}
                      <span className="text-sm font-normal text-muted-foreground">/mo</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Annual equivalent {tier.annualEquivalent} • Onboarding {tier.onboardingFee} (waived on annual / first 3)
                    </p>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">{tier.summary}</p>

                  <ul className="space-y-2 pt-3 border-t border-border/60">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-foreground">
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-border/60 space-y-1.5">
                  <Button
                    variant={tier.highlighted ? 'default' : 'outline'}
                    className="w-full font-semibold"
                    onClick={() => {
                      trackEvent('click_cta', { location: 'pricing', label: `Start 14-day pilot (${tier.name})` })
                      document.getElementById('pilot')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    Start 14-day pilot
                  </Button>
                  <p className="text-[11px] text-muted-foreground text-center">
                    Runs inside your own servers. No credit card required.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expandable Full Pricing Footnotes */}
        <div className="rounded-2xl liquid-glass p-5 space-y-3 text-xs text-muted-foreground">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="font-semibold text-foreground">
              Worked Annual Savings &amp; SLA Commitments
            </span>
            <button
              type="button"
              onClick={() => setShowFullDetails(!showFullDetails)}
              className="text-xs font-semibold text-purple-700 dark:text-purple-400 hover:underline self-start sm:self-auto cursor-pointer"
            >
              {showFullDetails ? 'Hide full pricing notes' : 'See full pricing notes'}
            </button>
          </div>
          {showFullDetails && (
            <div className="space-y-2 pt-2 border-t border-border/60 leading-relaxed">
              <p>
                <strong>Annual Savings Worked Examples:</strong> Growth Managed Cloud is USD $990/mo billed annually vs USD $1,290/mo month-to-month (23.2% savings) + USD $1,990 onboarding waived. Enterprise Managed Cloud annual savings are 20.1% (USD $2,790/mo vs USD $3,490/mo) + USD $3,990 onboarding waived.
              </p>
              <p>
                <strong>Enterprise SLA:</strong> Up to 99.9% / 99.99% uptime SLA and 1-hour Severity-1 response are contractual commitments under Enterprise agreements backed by multi-AZ ASEAN cloud clusters.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
