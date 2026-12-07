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
    id: 'omnichannel-retail',
    sector: 'Multi-Outlet Retail & Distribution (MY / ID)',
    stack: 'ERP • POS & WMS • Shopee / Lazada • CRM',
    role: 'Managing Director (Protected under NDA)',
    headlineOutcome: 'Up to 18 hrs/week saved on management reporting',
    challenge:
      'Sales, Finance, and Warehouse reported conflicting margin and stock numbers across 2,400+ undocumented tables—forcing IT to spend days pulling manual spreadsheets.',
    outcomes: [
      'Up to 18 hours/week saved across finance and operations (baseline: 20+ hours/week spent reconciling spreadsheets).',
      'Reconciliation discrepancies reduced by up to 87% within 30 days.',
    ],
    quote:
      'Monday morning numbers finally match across Sales and Finance—and our managers look up definitions without waiting days on IT.',
  },
  {
    id: 'healthcare-telemedicine',
    sector: 'Regional Healthcare & Clinics (TH / ID / MY)',
    stack: 'MySQL (12 branch clusters) • Patient Billing • PDPA / UU PDP',
    role: 'Chief Medical & Operations Officer (Protected under NDA)',
    headlineOutcome: 'Over 45,000 patient records protected in up to 48 hours',
    challenge:
      'Growing clinic branches created risk of patient phone numbers and health records slipping into test databases and staff spreadsheets.',
    outcomes: [
      'Over 45,000 patient records audited in up to 48 hours (baseline: manual sample checks covering <15% of tables).',
      'Zero unmasked customer leaks across 12 branch databases; zero sensitive data sent outside company servers.',
    ],
    quote:
      'The deciding factor was that zero patient data leaves our servers. We get clear visibility without exposing a single record.',
  },
  {
    id: 'payments-fintech',
    sector: 'Digital Financial Services & Lending (PH / VN / ID)',
    stack: 'PostgreSQL • Payment Gateways • KYC / ID Masking',
    role: 'Head of Operations & Risk (Protected under NDA)',
    headlineOutcome: 'Up to 92% faster regional privacy & audit prep',
    challenge:
      'Quarterly compliance reviews required 3 engineers spending 3 weeks manually tracing customer and transaction fields across payment and loan databases.',
    outcomes: [
      'Audit report preparation compressed up to 96% (from 15 business days down to 4 hours).',
      'Identified and masked up to 14 legacy endpoints exposing customer national IDs and bank details.',
    ],
    quote:
      'KaoinAI turned our quarterly compliance review into an automated report—saving hundreds of engineering hours.',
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
            Measured Outcomes Across ASEAN SMEs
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
