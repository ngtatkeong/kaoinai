import { Link } from 'react-router'
import { Database, Search, CheckCircle, Rocket, ArrowRight, ShieldCheck, Lock } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

const steps = [
  {
    number: '01',
    icon: Database,
    title: 'Connect (Read-Only)',
    boundary: 'TLS 1.3 • Read-only credentials',
    description:
      'Connect your database, warehouse, or ERP via read-only credentials. Raw customer rows stay inside your private database perimeter.',
  },
  {
    number: '02',
    icon: Search,
    title: 'Scan Metadata (In VPC)',
    boundary: 'Metadata only • 0 bytes customer data touched',
    description:
      'In-memory AST parsing indexes schema metadata, column definitions, and syntax trees inside your VPC without storing raw rows.',
  },
  {
    number: '03',
    icon: CheckCircle,
    title: 'Review Suggestions',
    boundary: 'Table-bound DPIA & Living RoPA',
    description:
      'Inspect detected PII columns, dynamic SHA-256 masking rules, lineage graphs, and golden-record MDM configurations.',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Deploy & Monitor',
    boundary: 'Continuous drift detection',
    description:
      'Activate masking and compliance workflows in up to 48 hours. Monitor schema migrations and DPIA drift continuously.',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-muted/30 border-b border-border/60 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
            Zero-Egress Architecture
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            How KaoinAI Works Without Touching Your Rows
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Operates exclusively on schema metadata, column definitions, and AST syntax trees inside your private VPC or on-premises environment.
          </p>
        </div>

        {/* 4 Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="bg-card text-card-foreground rounded-2xl p-6 border border-border flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <span className="text-xl font-mono font-extrabold text-muted-foreground/50">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-border/60">
                  <span className="inline-block text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
                    {step.boundary}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Zero-Egress Data-Flow Architecture Diagram (Section 13 requirement) */}
        <div className="bg-card text-card-foreground rounded-3xl border border-border p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-border/60">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-sm sm:text-base font-bold text-foreground">
                Data-Flow Boundary Diagram (Inside Customer VPC / On-Premises)
              </h3>
            </div>
            <span className="text-xs font-mono text-muted-foreground">
              AWS ap-southeast-1 • Azure • GCP VPC • On-Premises
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-7 gap-3 items-center">
            {/* Node 1 */}
            <div className="lg:col-span-1 p-4 rounded-xl bg-muted/50 border border-border text-center">
              <div className="text-xs font-mono font-bold text-foreground">Source Database</div>
              <div className="text-[11px] text-muted-foreground mt-1">
                PostgreSQL, Snowflake, MySQL, BigQuery
              </div>
            </div>

            {/* Arrow 1 */}
            <div className="lg:col-span-1 flex flex-col items-center justify-center text-center py-1">
              <span className="text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                TLS 1.3 • Read-only
              </span>
              <ArrowRight className="w-4 h-4 text-muted-foreground rotate-90 lg:rotate-0 my-1" />
              <span className="text-[11px] font-mono text-muted-foreground">
                0 bytes customer data touched
              </span>
            </div>

            {/* Node 2 */}
            <div className="lg:col-span-1 p-4 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-center">
              <div className="text-xs font-mono font-bold text-purple-900 dark:text-purple-200">
                AST Scan (In VPC)
              </div>
              <div className="text-[11px] text-muted-foreground mt-1">
                Schema metadata &amp; syntax trees only
              </div>
            </div>

            {/* Arrow 2 */}
            <div className="lg:col-span-1 flex flex-col items-center justify-center text-center py-1">
              <span className="text-[11px] font-mono font-semibold text-purple-700 dark:text-purple-300">
                Metadata only
              </span>
              <ArrowRight className="w-4 h-4 text-muted-foreground rotate-90 lg:rotate-0 my-1" />
              <span className="text-[11px] font-mono text-muted-foreground">
                AES-256-GCM
              </span>
            </div>

            {/* Node 3 */}
            <div className="lg:col-span-1 p-4 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-center">
              <div className="text-xs font-mono font-bold text-purple-900 dark:text-purple-200">
                Catalog, Lineage &amp; DPIA/RoPA
              </div>
              <div className="text-[11px] text-muted-foreground mt-1">
                Table-bound inventory &amp; drift alerts
              </div>
            </div>

            {/* Arrow 3 */}
            <div className="lg:col-span-1 flex flex-col items-center justify-center text-center py-1">
              <span className="text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                Zero outbound egress
              </span>
              <ArrowRight className="w-4 h-4 text-muted-foreground rotate-90 lg:rotate-0 my-1" />
              <span className="text-[11px] font-mono text-muted-foreground">
                No model training
              </span>
            </div>

            {/* Node 4 */}
            <div className="lg:col-span-1 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center">
              <div className="text-xs font-mono font-bold text-emerald-900 dark:text-emerald-200">
                Masking (In VPC)
              </div>
              <div className="text-[11px] text-muted-foreground mt-1">
                Dynamic SHA-256 PII protection
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-border/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
              <span>
                How metadata-only cataloging, retention and encryption work — and what to request under NDA.
              </span>
            </div>
            <Link
              to="/security"
              onClick={() => trackEvent('click_security_whitepaper', { location: 'how_it_works' })}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-700 dark:text-purple-400 hover:underline shrink-0"
            >
              <span>See security &amp; compliance detail</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
