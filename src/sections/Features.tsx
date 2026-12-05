import { Link } from 'react-router'
import { GitFork, Shield, FileCheck2, ArrowRight } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

const BUYER_JOBS = [
  {
    role: 'For the Principal Data Architect',
    job: 'Find and trust the schema',
    icon: GitFork,
    outcome:
      'Trace any dashboard metric back to its exact tables and catch breaking schema changes before downstream BI fails.',
    mechanism:
      'Column-level lineage DAG, AI-enhanced semantic catalog, and continuous schema drift detection.',
    proof:
      'Impact analysis flags downstream models and BI boards when a column changes (for example, invoices.amount_cents).',
    ctaLabel: 'See the product tour',
    href: '#product-tour',
    isRoute: false,
  },
  {
    role: 'For the Enterprise CISO',
    job: 'Prove nothing leaked',
    icon: Shield,
    outcome:
      'Govern and catalog production databases without raw customer rows or financial ledgers ever leaving your VPC.',
    mechanism:
      'Metadata-only AST parsing, zero raw data stored, zero model training under a zero-retention SLA, TLS 1.3 and AES-256-GCM.',
    proof:
      'Deployable as an air-gapped sovereign container in AWS (ap-southeast-1), Azure, Google Cloud VPC, or on-premises.',
    ctaLabel: 'See security & compliance detail',
    href: '/security',
    isRoute: true,
  },
  {
    role: 'For Compliance & the DPO',
    job: 'Produce inventory & DPIA on demand',
    icon: FileCheck2,
    outcome:
      'Keep your DPIA and living Record of Processing Activities (RoPA) bound to physical tables and updated on schema drift.',
    mechanism:
      'Automated PII detection, dynamic SHA-256 masking, and statutory mappings to Singapore PDPA and MAS TRM Sections 11 & 12.',
    proof:
      'Payments archetype: up to 92% faster MAS TRM audit preparation (baseline: 3 engineers, 3 weeks manually tracing lineage).',
    ctaLabel: 'See the product tour',
    href: '#product-tour',
    isRoute: false,
  },
]

export default function Features() {
  return (
    <section
      id="buyer-jobs"
      className="py-16 sm:py-24 bg-background border-y border-border/60 scroll-mt-20"
    >
      <span id="features" className="sr-only" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
            Built Around Three Roles
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            One Platform, Three Operational Jobs
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Each team gets the exact workflow it needs from the same schema-bound metadata layer.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {BUYER_JOBS.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.role}
                className="bg-card text-card-foreground rounded-2xl border border-border p-6 flex flex-col justify-between shadow-2xs"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-mono font-semibold text-purple-700 dark:text-purple-400">
                        {item.role}
                      </p>
                      <h3 className="text-lg font-bold text-foreground">{item.job}</h3>
                    </div>
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div>
                      <span className="text-xs font-mono uppercase text-muted-foreground block">
                        Outcome
                      </span>
                      <p className="text-foreground leading-relaxed">{item.outcome}</p>
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase text-muted-foreground block">
                        Mechanism
                      </span>
                      <p className="text-muted-foreground text-xs leading-relaxed">
                        {item.mechanism}
                      </p>
                    </div>
                    <div className="p-3 rounded-xl bg-muted/50 border border-border/60">
                      <span className="text-[11px] font-mono uppercase text-muted-foreground block">
                        Verified on site
                      </span>
                      <p className="text-xs text-foreground mt-0.5 leading-snug">{item.proof}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-border/60">
                  {item.isRoute ? (
                    <Link
                      to={item.href}
                      onClick={() =>
                        trackEvent('explore_feature', { feature_name: item.role })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 dark:text-purple-400 hover:underline"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() =>
                        trackEvent('explore_feature', { feature_name: item.role })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 dark:text-purple-400 hover:underline"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
