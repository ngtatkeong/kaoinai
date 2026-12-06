import { Link } from 'react-router'
import { ArrowRight, Quote, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { trackEvent } from '@/lib/analytics'

interface CaseArchetype {
  id: string
  sector: string
  stack: string
  role: string
  headlineOutcome: string
  challenge: string
  outcomes: string[]
  quote: string
}

const CASE_ARCHETYPES: CaseArchetype[] = [
  {
    id: 'payments-fintech',
    sector: 'Payments & Fintech',
    stack: 'PostgreSQL • Stripe • AWS S3 • MAS TRM',
    role: 'Principal Security Architect (Protected under NDA)',
    headlineOutcome: 'Up to 92% faster MAS TRM audit preparation',
    challenge:
      'Quarterly audits required 3 engineers spending 3 weeks manually tracing transaction lineage across Stripe, PostgreSQL, and AWS S3.',
    outcomes: [
      'Audit report generation compressed up to 96% (from baseline 15 business days down to 4 hours).',
      'Identified and masked up to 14 legacy endpoints exposing customer NRICs.',
    ],
    quote:
      'KaoinAI turned our quarterly regulatory audit into an automated report. Column lineage alone saved hundreds of engineering hours.',
  },
  {
    id: 'omnichannel-retail',
    sector: 'Omnichannel Retail',
    stack: 'Snowflake • Shopify • WMS • PDPA §24',
    role: 'VP of Data Engineering (Protected under NDA)',
    headlineOutcome: 'Up to 18 hrs/week saved on reporting',
    challenge:
      'Operations and analytics teams spent 20+ analyst hours/week deciphering undocumented schemas across Shopify, warehouse WMS, and order channels.',
    outcomes: [
      'Up to 18 hours/week saved for senior analysts (baseline: 20+ analyst hours/week on manual spreadsheets).',
      'Reconciliation errors reduced by up to 87% in 30 days (against pre-implementation discrepancy frequency).',
    ],
    quote:
      'Our teams search the AI-aided database knowledgebase to understand schema definitions and verified SKU lineage without interrupting data engineers.',
  },
  {
    id: 'healthcare-telemedicine',
    sector: 'Healthcare & Telemedicine',
    stack: 'MySQL (12 clusters) • MOH Telemed / PDPA',
    role: 'Chief Medical & Technology Officer (Protected under NDA)',
    headlineOutcome: 'Over 45,000 patient records audited in up to 48 hours',
    challenge:
      'Scaling consultation portals created risk of patient health identifiers slipping into staging databases and analytics dashboards.',
    outcomes: [
      'Over 45,000 patient records audited in up to 48 hours (baseline: manual sample audits covering <15% of tables).',
      'Zero PII leaks across 12 database clusters; zero sensitive data sent to external AI models.',
    ],
    quote:
      'The deciding factor was the zero-raw-data retention architecture. We get AI-assisted governance without exposing a single patient record.',
  },
]

export default function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="relative overflow-hidden py-16 sm:py-24 bg-gradient-to-br from-background via-purple-50/50 to-indigo-50/50 dark:via-purple-950/20 dark:to-indigo-950/20 border-b border-border/60 scroll-mt-20"
    >
      <div className="absolute top-24 right-1/3 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
            Case Archetypes (Protected Under NDA)
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Measured Outcomes Across Regulated Sectors
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Client names are withheld under mutual NDA. Outcomes are reported with their pre-implementation baselines.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {CASE_ARCHETYPES.map((item) => (
            <div
              key={item.id}
              className="liquid-glass text-card-foreground rounded-2xl p-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-xs font-mono font-semibold text-purple-700 dark:text-purple-400">
                    {item.sector}
                  </span>
                  <h3 className="text-lg font-bold text-foreground leading-snug">
                    {item.headlineOutcome}
                  </h3>
                  <p className="text-xs font-mono text-muted-foreground">{item.stack}</p>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {item.challenge}
                </p>

                <ul className="space-y-2 pt-2 border-t border-border/60">
                  {item.outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-foreground leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>

                <blockquote className="p-3.5 rounded-xl bg-muted/40 border border-border/60 text-xs text-muted-foreground italic space-y-1.5">
                  <div className="flex items-start gap-2">
                    <Quote className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                    <span>&ldquo;{item.quote}&rdquo;</span>
                  </div>
                  <footer className="not-italic font-mono text-[11px] text-foreground pt-1">
                    — {item.role}
                  </footer>
                </blockquote>
              </div>

              <div className="pt-5 mt-5 border-t border-border/60">
                <Button asChild variant="outline" size="sm" className="w-full gap-1.5 font-semibold">
                  <Link
                    to="/contact?topic=Anonymised%20Case%20Study%20Request"
                    onClick={() =>
                      trackEvent('click_case_study_cta', { location: `case_${item.id}` })
                    }
                  >
                    <span>Request the full anonymised case study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
