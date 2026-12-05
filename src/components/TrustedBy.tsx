import { Link } from 'react-router'
import { ShieldCheck, ArrowRight } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

interface ArchetypeTile {
  initials: string
  sector: string
  stack: string
  role: string
  outcome?: string
  baseline?: string
  hasCaseStudy: boolean
}

const ARCHETYPE_TILES: ArchetypeTile[] = [
  {
    initials: 'FT',
    sector: 'Payments & Fintech',
    stack: 'PostgreSQL • MAS TRM',
    role: 'Principal Security Architect',
    outcome: 'Up to 92% faster MAS TRM audit preparation',
    baseline: 'Baseline: 3 engineers, 3 weeks manually tracing Stripe, PostgreSQL & AWS S3.',
    hasCaseStudy: true,
  },
  {
    initials: 'RE',
    sector: 'Omnichannel Retail',
    stack: 'Snowflake • PDPA §24',
    role: 'VP of Data Engineering',
    outcome: 'Up to 18 hrs/week saved on reconciliation',
    baseline: 'Baseline: 20+ analyst hours/week before implementation.',
    hasCaseStudy: true,
  },
  {
    initials: 'HC',
    sector: 'Healthcare & Telemedicine',
    stack: 'MySQL • MOH Telemed / PDPA',
    role: 'Chief Medical & Technology Officer',
    outcome: 'Over 45,000 patient records audited in up to 48 hours',
    baseline: 'Baseline: manual sample audits covering <15% of tables.',
    hasCaseStudy: true,
  },
  {
    initials: 'WM',
    sector: 'Quantitative Wealth',
    stack: 'BigQuery • dbt lineage',
    role: 'Data & Risk Engineering',
    hasCaseStudy: false,
  },
  {
    initials: 'SC',
    sector: 'Sovereign Cloud Infrastructure',
    stack: 'Air-Gapped Private VPC',
    role: 'Platform Security & Infrastructure',
    hasCaseStudy: false,
  },
]

export default function TrustedBy() {
  return (
    <section
      id="proof-band"
      className="py-12 sm:py-16 bg-muted/30 border-b border-border/60 relative z-20 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-muted-foreground">
            Sector Archetypes Deployed Across Singapore &amp; ASEAN
          </p>
        </div>

        {/* 5 Archetype Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ARCHETYPE_TILES.map((tile) => (
            <div
              key={tile.initials}
              className="bg-card text-card-foreground rounded-2xl border border-border p-4 flex flex-col justify-between shadow-2xs"
            >
              <div className="space-y-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                    {tile.initials}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm text-foreground leading-snug">
                      {tile.sector}
                    </h3>
                    <p className="text-xs font-mono text-muted-foreground">
                      {tile.stack}
                    </p>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground border-t border-border/60 pt-2">
                  Role: <span className="text-foreground font-medium">{tile.role}</span>
                </p>

                {tile.outcome && (
                  <div className="pt-1 space-y-1">
                    <p className="text-xs font-semibold text-purple-700 dark:text-purple-300 leading-snug">
                      {tile.outcome}
                    </p>
                    {tile.baseline && (
                      <p className="text-xs text-muted-foreground leading-snug">
                        {tile.baseline}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {tile.hasCaseStudy && (
                <div className="pt-3 mt-3 border-t border-border/60">
                  <a
                    href="#case-studies"
                    onClick={() =>
                      trackEvent('click_case_study_cta', { location: `proof_band_${tile.initials}` })
                    }
                    className="inline-flex items-center gap-1 text-xs font-semibold text-purple-700 dark:text-purple-400 hover:underline"
                  >
                    <span>Read case archetype</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Single Consolidated NDA Explanation Line */}
        <p className="text-xs text-muted-foreground text-center max-w-4xl mx-auto leading-relaxed">
          Client names are withheld under mutual NDA. Sector, stack, role and measured outcomes are as deployed;{' '}
          <Link to="/contact?topic=Anonymised%20Case%20Study%20Request" className="underline underline-offset-2 text-foreground hover:text-purple-700 dark:hover:text-purple-400">
            full anonymised case studies are available on request
          </Link>
          .
        </p>

        {/* Compliance Strip linking to Section 10 Trust Layer (/security) */}
        <div className="rounded-2xl bg-card border border-border p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                DPIAs and your data inventory, bound to the physical tables they describe, updated when the schema drifts.
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                How metadata-only cataloging, retention and encryption work — and what to request under NDA.
              </p>
            </div>
          </div>

          <Link
            to="/security"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 dark:text-purple-400 hover:underline shrink-0"
          >
            <span>See security &amp; compliance detail</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
