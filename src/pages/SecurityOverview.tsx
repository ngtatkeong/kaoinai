import { useState } from 'react'
import { ShieldCheck, Lock, Server, EyeOff, Cpu, ArrowLeft, ArrowRight, CheckCircle2, FileText } from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { trackEvent } from '@/lib/analytics'

const TRUST_STATUS_LINES = [
  {
    framework: 'MAS TRM Guidelines (Sections 11 & 12)',
    status: 'Maps directly to dual-custodian access controls, cyber resilience monitoring, and continuous audit trails.',
    lastUpdated: 'last updated 25 November 2026',
  },
  {
    framework: 'Singapore PDPA 2012 (Sections 4(2) & 24)',
    status: 'Supports Data Intermediary Protection Obligations and automated living RoPA.',
    lastUpdated: 'last updated 25 November 2026',
  },
  {
    framework: 'ISO/IEC 27701:2019',
    status: 'Framework followed for table-bound DPIA ledgering (formal certification is not claimed).',
    lastUpdated: 'last updated 5 December 2026',
  },
  {
    framework: 'SOC 2 Type II & ISO 27001',
    status: 'Controls are engineered to align with SOC 2 Type II, ISO/IEC 27001, and MAS TRM guidelines. Independent third-party audit and penetration-test reports are currently underway and will be shared under NDA upon completion.',
    lastUpdated: 'last updated 7 December 2026',
  },
  {
    framework: 'Malaysia PDPA, Indonesia UU PDP & GDPR',
    status: 'Regional cross-border processing registry mappings (Malaysia PDPA, Indonesia UU PDP Article 31, GDPR Article 30).',
    lastUpdated: 'last updated 25 November 2026',
  },
]

const REQUESTABLE_DOCS = [
  {
    id: 'architecture-detail',
    title: 'Zero-Egress Architecture & VPC Topology Detail',
    description: 'Read-only metadata mesh, TLS 1.3 / AES-256-GCM key management, and AWS ap-southeast-1 / on-premises container specs.',
    gate: 'Protected under mutual NDA',
  },
  {
    id: 'dpia-ropa-sample',
    title: 'Table-Bound DPIA & Living RoPA Sample Export',
    description: 'Sample schema-bound DPIA and Singapore PDPA / MAS TRM statutory inventory demonstrated in the product tour.',
    gate: 'Protected under mutual NDA',
  },
]

export default function SecurityOverview() {
  const [selectedDoc, setSelectedDoc] = useState(REQUESTABLE_DOCS[0].id)
  const [workEmail, setWorkEmail] = useState('')
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!workEmail.trim() || !company.trim() || !role.trim()) return
    trackEvent('submit_lead', {
      email: workEmail.trim(),
      source: `trust_layer_doc_${selectedDoc}`,
    })
    setSubmitted(true)
  }

  return (
    <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-foreground space-y-12">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-purple-700 dark:text-purple-400 hover:underline"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>

      {/* Header */}
      <div className="border-b border-border pb-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
          <ShieldCheck size={14} />
          <span>Trust Layer • Security &amp; Compliance Detail</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Security, Zero-Egress Architecture &amp; Compliance Mappings
        </h1>
        <p className="text-base text-muted-foreground">
          How metadata-only cataloging, retention, and encryption work — and what to request under NDA.
        </p>
      </div>

      {/* Four Security Tiles in Full */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">1. Core Security Architecture</h2>
        <div className="rounded-2xl overflow-hidden border border-border bg-card shadow-sm">
          <img
            src="/security-architecture.jpg"
            alt="KaoinAI zero-egress security architecture inside private server perimeter"
            className="w-full max-h-[340px] object-cover object-center"
            loading="eager"
            decoding="async"
          />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-card border border-border space-y-2">
            <div className="flex items-center gap-2 font-bold text-base">
              <EyeOff className="w-4 h-4 text-purple-600" />
              <span>Zero Raw Data Stored</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Operates exclusively on schema metadata, column definitions, and AST syntax trees; customer records and financial ledgers never leave the private database perimeter.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-card border border-border space-y-2">
            <div className="flex items-center gap-2 font-bold text-base">
              <Cpu className="w-4 h-4 text-purple-600" />
              <span>Zero AI Model Training</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Strict contractual zero-retention SLAs; proprietary queries, table structures, and vocabulary are never stored or used to fine-tune public LLMs.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-card border border-border space-y-2">
            <div className="flex items-center gap-2 font-bold text-base">
              <Lock className="w-4 h-4 text-purple-600" />
              <span>Cryptographic Isolation</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              TLS 1.3 with forward secrecy in transit; in-memory configuration caching secured with AES-256-GCM envelope encryption and dual-custodian key management.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-card border border-border space-y-2">
            <div className="flex items-center gap-2 font-bold text-base">
              <Server className="w-4 h-4 text-purple-600" />
              <span>Air-Gapped Sovereign VPC</span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Deployable as an isolated sovereign container in AWS (ap-southeast-1), Azure, or Google Cloud VPC, or on-premises without external network dependencies.
            </p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          <strong>Deployment models:</strong> Self-hosted Docker, private VPC Kubernetes (Helm), Managed Cloud (AWS Singapore <code className="font-mono">ap-southeast-1</code>), or air-gapped on-premises.
        </p>
      </section>

      {/* Statute Mappings with Dated Status Lines */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">2. Statutory &amp; Framework Mappings</h2>
        <div className="space-y-3">
          {TRUST_STATUS_LINES.map((item) => (
            <div
              key={item.framework}
              className="p-4 rounded-xl bg-card border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <div className="space-y-1">
                <h3 className="text-sm font-bold">{item.framework}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.status}</p>
              </div>
              <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                {item.lastUpdated}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Security & DPO Contact Route */}
      <section className="p-6 rounded-2xl bg-muted/40 border border-border space-y-2">
        <h2 className="text-lg font-bold">3. Security &amp; Data Protection Contact</h2>
        <p className="text-sm text-foreground">
          Data Protection Officer (DPO): Ng Tat Keong (
          <a href="mailto:tk.ng@kaoinai.com" className="underline">
            tk.ng@kaoinai.com
          </a>
          )
        </p>
        <p className="text-xs text-muted-foreground">
          Architecture &amp; Procurement: <a href="mailto:hello@kaoinai.com" className="underline">hello@kaoinai.com</a> • WhatsApp: +65 9389 3043 • Singapore (Corporate HQ) • Kuala Lumpur (Engineering &amp; Operations)
        </p>
      </section>

      {/* Requestable Layer (NDA-Gated) */}
      <section id="request-documents" className="p-6 sm:p-8 rounded-2xl bg-card border border-border space-y-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-purple-700 dark:text-purple-400">
            <FileText className="w-4 h-4" />
            <span>Requestable Documentation (NDA)</span>
          </div>
          <h2 className="text-xl font-bold">4. Request Architecture or DPIA/RoPA Sample Material</h2>
          <p className="text-xs text-muted-foreground">
            Available documents are listed below. Each item is gated under mutual NDA to protect proprietary deployment topologies. Third-party audit and penetration-test reports are in progress and are not listed here.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {REQUESTABLE_DOCS.map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => setSelectedDoc(doc.id)}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                selectedDoc === doc.id
                  ? 'border-purple-600 bg-purple-50/50 dark:bg-purple-950/30'
                  : 'border-border hover:border-purple-400'
              }`}
            >
              <div className="text-sm font-bold">{doc.title}</div>
              <p className="text-xs text-muted-foreground mt-1">{doc.description}</p>
              <span className="inline-block text-[11px] font-mono text-purple-700 dark:text-purple-400 mt-2">
                {doc.gate}
              </span>
            </button>
          ))}
        </div>

        {submitted ? (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 text-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground">Request logged for {workEmail}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Our DPO / security team will review the NDA request and respond to {company}.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleRequestSubmit} className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="trust-email">Work email *</Label>
              <Input
                id="trust-email"
                type="email"
                required
                value={workEmail}
                onChange={(e) => setWorkEmail(e.target.value)}
                placeholder="name@company.com"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="trust-company">Company *</Label>
              <Input
                id="trust-company"
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company name"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="trust-role">Role *</Label>
              <Input
                id="trust-role"
                type="text"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. CISO, DPO, Data Architect"
              />
            </div>
            <div className="sm:col-span-3">
              <Button type="submit" className="font-semibold gap-2">
                <span>Request Security Pack &amp; NDA</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </form>
        )}
      </section>

      {/* Bottom Primary Security Pack & NDA CTA */}
      <section className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-purple-900 to-indigo-950 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
        <div className="space-y-1">
          <h3 className="text-lg font-bold">Evaluating for Regulated Financial Services or Healthcare?</h3>
          <p className="text-xs sm:text-sm text-purple-100/85">
            Request our architecture pack, encryption whitepaper, and mutual NDA directly.
          </p>
        </div>
        <Button
          type="button"
          onClick={() => {
            document.getElementById('request-documents')?.scrollIntoView({ behavior: 'smooth' })
            setTimeout(() => document.getElementById('trust-email')?.focus(), 400)
          }}
          className="bg-white text-purple-950 hover:bg-purple-100 font-bold shrink-0 gap-2 cursor-pointer"
        >
          <span>Request Security Pack &amp; NDA</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </section>
    </div>
  )
}
