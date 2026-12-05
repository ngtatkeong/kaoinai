import { Check, X } from 'lucide-react'

interface ComparisonRow {
  dimension: string
  kaoinai: string
  legacy: string
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: 'Time to Value & Setup',
    kaoinai: 'Up to 48 hours production go-live (depends on environment complexity & VPC provisioning)',
    legacy: '3 to 9 months onboarding (requires external system integrators)',
  },
  {
    dimension: 'Annual Cost (TCO)*',
    kaoinai: 'USD $3,840 – $11,880 / yr (USD $320/mo On-Prem Starter to USD $990/mo Cloud Growth annual; Enterprise USD $2,790/mo)',
    legacy: 'USD $30,000 – $100,000+ / yr licensing plus external SI retainers',
  },
  {
    dimension: 'Who Can Use It',
    kaoinai: 'AI-enhanced catalog & living DB knowledgebase (no SQL expertise required)',
    legacy: 'Certified data architects and engineers only',
  },
  {
    dimension: 'Column-Level Lineage',
    kaoinai: 'Automated AST-parsed lineage DAG across databases, dbt, and BI',
    legacy: 'Manual rule mappings and YAML configuration',
  },
  {
    dimension: 'DPIA & RoPA Binding',
    kaoinai: 'Table-bound DPIA & living RoPA updated automatically on schema drift',
    legacy: 'Static spreadsheets and disconnected survey portals',
  },
  {
    dimension: 'Data Egress Model',
    kaoinai: 'Zero-egress metadata only; deployable in customer VPC or on-premises',
    legacy: 'Cloud SaaS metadata/sample ingestion outside customer VPC',
  },
]

export default function Comparison() {
  return (
    <section
      id="compare"
      className="py-16 sm:py-24 bg-background border-b border-border/60 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
            Architectural Comparison
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            KaoinAI vs. Legacy Governance Platforms
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Six key operational differences — with cost and timeline derivations shown directly below.
          </p>
        </div>

        {/* Horizontally scrollable on mobile with fixed first column */}
        <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-2xs">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-border bg-muted/50 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                <th className="py-3.5 px-4 sticky left-0 bg-muted z-10 w-48">Dimension</th>
                <th className="py-3.5 px-4 text-purple-700 dark:text-purple-300">KaoinAI</th>
                <th className="py-3.5 px-4">Legacy Platforms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-xs sm:text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.dimension} className="align-top">
                  <td className="py-4 px-4 font-semibold text-foreground sticky left-0 bg-card z-10 border-r border-border/60">
                    {row.dimension}
                  </td>
                  <td className="py-4 px-4 text-foreground">
                    <div className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{row.kaoinai}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">
                    <div className="flex items-start gap-2">
                      <X className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      <span>{row.legacy}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Derivation note directly beside/below the table */}
        <p className="text-xs text-muted-foreground leading-relaxed bg-muted/40 p-4 rounded-xl border border-border/60">
          <strong>* Cost &amp; Timeline Derivation:</strong> Legacy platform figures (USD $30,000–$100,000+/yr and 3–9 month onboarding) are derived from published entry licensing models and typical external system-integrator contracts for enterprise governance tools. KaoinAI&apos;s USD $320–$990/mo range covers On-Premises Starter (USD $320/mo annual) through Managed Cloud Growth (USD $990/mo annual); Enterprise Managed Cloud is USD $2,790/mo. All figures are in USD.
        </p>
      </div>
    </section>
  )
}
