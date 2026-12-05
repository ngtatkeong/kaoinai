import { Link } from 'react-router'
import { FileText, Download, ArrowRight } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

const FEATURED_PAPERS = [
  {
    id: 'mas-trm-pdpa',
    code: 'KAI-UNIV-WP-2026-03',
    category: 'Regulatory & Compliance',
    title: 'Governing AI in Regulated Jurisdictions: Singapore PDPA & MAS TRM Compliance Standard',
    summary:
      'Operational directives mapping Singapore PDPC GenAI Advisory Guidelines and MAS TRM controls to table-bound DPIA and automated RoPA.',
    fileUrl: '/downloads/2026-MAS-TRM-PDPA-AI-Regulatory-Standard.pdf',
    fileName: '2026-MAS-TRM-PDPA-AI-Regulatory-Standard.pdf',
  },
  {
    id: 'pdpa-checklist',
    code: 'KAI-UNIV-OP-2026-04',
    category: 'Readiness Checklist',
    title: '2026 Singapore SME Data Governance & PDPA Readiness Checklist',
    summary:
      'Step-by-step statutory compliance audit manual for business owners, data officers, and growing teams.',
    fileUrl: '/downloads/2026-SME-Data-Governance-PDPA-Checklist.pdf',
    fileName: '2026-SME-Data-Governance-PDPA-Checklist.pdf',
  },
  {
    id: 'genai-governance',
    code: 'KAI-UNIV-WP-2026-01',
    category: 'GenAI & Agentic Systems',
    title: 'Data Governance for Generative AI & Agentic Systems: The 2026 Implementation Guide',
    summary:
      'Active metadata framework for semantic grounding, dynamic SHA-256 PII sanitation, and prompt-to-source query lineage.',
    fileUrl: '/downloads/2026-Data-Governance-For-GenAI-Implementation.pdf',
    fileName: '2026-Data-Governance-For-GenAI-Implementation.pdf',
  },
]

export default function KnowledgeCenter() {
  return (
    <section
      id="knowledge-center"
      className="py-16 sm:py-24 bg-muted/30 border-b border-border/60 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
              Knowledge Center
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              Technical Standards &amp; Compliance Guides
            </h2>
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              Direct PDF downloads with zero sign-in barrier.
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-purple-700 dark:text-purple-400 hover:underline shrink-0"
          >
            <span>Browse full library (11 papers &amp; articles)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {FEATURED_PAPERS.map((paper) => (
            <div
              key={paper.id}
              className="bg-card text-card-foreground rounded-2xl border border-border p-6 flex flex-col justify-between shadow-2xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
                  <span>{paper.category}</span>
                  <span>{paper.code}</span>
                </div>
                <h3 className="text-base font-bold text-foreground leading-snug">
                  {paper.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {paper.summary}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-border/60">
                <a
                  href={paper.fileUrl}
                  download={paper.fileName}
                  onClick={() =>
                    trackEvent('download_lead_magnet', {
                      email: 'ungated_direct_download',
                      reference_id: paper.code,
                    })
                  }
                  className="inline-flex items-center gap-2 text-xs font-semibold text-purple-700 dark:text-purple-400 hover:underline"
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>Download PDF</span>
                  <Download className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
