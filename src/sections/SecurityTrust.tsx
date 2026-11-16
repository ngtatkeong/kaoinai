import { 
  ShieldCheck, 
  Lock, 
  EyeOff, 
  Server, 
  FileCheck2, 
  CheckCircle2, 
  FileText, 
  Cpu
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { trackEvent } from '@/lib/analytics'
import { getWhatsAppUrl, WHATSAPP_NUMBER } from '@/lib/whatsapp'

const securityPillars = [
  {
    icon: EyeOff,
    title: 'Zero Raw Data Stored',
    badge: 'Metadata Only',
    badgeVariant: 'outline',
    description: 'KaoinAI operates exclusively on schema metadata, column definitions, and AST syntax trees. Customer records and operational financial ledgers never leave your private database perimeter.'
  },
  {
    icon: Cpu,
    title: 'Zero AI Model Training',
    badge: 'Zero-Retention SLA',
    badgeVariant: 'outline',
    description: 'We hold strict contractual zero-retention SLAs. Proprietary database queries, table structures, and corporate vocabulary are never stored or used to fine-tune public LLMs.'
  },
  {
    icon: Lock,
    title: 'Cryptographic Isolation',
    badge: 'TLS 1.3 & AES-256',
    badgeVariant: 'outline',
    description: 'All transit operations mandate TLS 1.3 with forward secrecy. In-memory configuration caching is secured with AES-256-GCM envelope encryption and dual-custodian key management.'
  },
  {
    icon: Server,
    title: 'Air-Gapped Sovereign VPC',
    badge: 'Zero Outbound Egress',
    badgeVariant: 'outline',
    description: 'Deploy KaoinAI as an isolated sovereign container within your AWS (ap-southeast-1), Azure, or Google Cloud VPC, or on-premises without external network dependencies.'
  }
]

const complianceItems = [
  {
    name: 'Singapore MAS TRM Guidelines',
    citation: 'Sections 11 & 12',
    description: 'Enforces dual-custodian access controls, cyber resilience monitoring, and continuous audit trails for financial institutions.',
    standard: 'Monetary Authority of SGP'
  },
  {
    name: 'Singapore PDPA 2012',
    citation: 'Section 4(2) & Section 24',
    description: 'Satisfies statutory Data Intermediary Protection Obligations and automates living Records of Processing Activities (RoPA).',
    standard: 'Singapore Statutory'
  },
  {
    name: 'Table-Bound DPIA Ledgering',
    citation: 'ISO/IEC 27701:2019',
    description: 'Binds automated Data Protection Impact Assessments directly to physical schemas and column data types containing PII.',
    standard: 'Privacy Engineering'
  },
  {
    name: 'Malaysia PDPA & Indonesia UU PDP',
    citation: 'Daftar & Article 31',
    description: 'Regional cross-border alignment for ASEAN data sovereignty, processing registries, and cross-border data transfer rules.',
    standard: 'ASEAN Regional'
  },
  {
    name: 'SOC 2 Type II Alignment',
    citation: 'Security & Confidentiality',
    description: 'Strict immutable audit logging, role-based access controls (RBAC), and continuous vulnerability verification.',
    standard: 'Enterprise Assurance'
  }
]

export default function SecurityTrust() {
  const handleWhitepaperClick = () => {
    trackEvent('click_security_whitepaper', { location: 'security_section' })
    const el = document.getElementById('cta')
    if (el) {
      const yOffset = -80
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset
      window.scrollTo({ top: y, behavior: 'smooth' })
    }
  }

  return (
    <section id="security" className="py-16 sm:py-24 bg-muted/30 border-y border-border/60 scroll-mt-20 text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Institutional Security &amp; Statutory Compliance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Your Customer Data Never Leaves Your VPC
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground">
            Architected specifically for Principal Data Architects, CISOs, and enterprise procurement teams who demand verifiable metadata-only cataloging, zero-egress boundaries, and Singapore statutory compliance.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {securityPillars.map((pillar, idx) => {
            const Icon = pillar.icon
            return (
              <Card 
                key={idx} 
                className="p-6 border-border/70 bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge variant="outline" className="text-[10px] uppercase font-mono tracking-wider border-border/80">
                      {pillar.badge}
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold mb-2">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-border/40 flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Verified Architecture</span>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Compliance & Regulatory Framework Cards */}
        <Card className="p-6 sm:p-10 border-border/80 bg-card text-card-foreground shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 pb-8 border-b border-border/60">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-1">
                <FileCheck2 className="w-4 h-4" /> Statutory Regulatory Governance
              </div>
              <h3 className="text-xl sm:text-2xl font-bold">
                Singapore MAS TRM Guidelines &amp; Singapore PDPA 2012
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl mt-1">
                Our automated governance blueprints map directly to MAS TRM Guidelines Section 11/12 controls and PDPA Section 24 Data Intermediary obligations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                onClick={handleWhitepaperClick}
                variant="outline"
                className="text-xs sm:text-sm border-border/80 hover:bg-muted/60"
              >
                <FileText className="w-4 h-4 mr-1.5 text-purple-500" />
                Request Architecture Sheet
              </Button>
              <a
                href={getWhatsAppUrl('Hi KaoinAI, our compliance team has questions regarding your MAS TRM and PDPA architecture.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs sm:text-sm shadow-sm transition-all"
                onClick={() => trackEvent('click_whatsapp', { number: WHATSAPP_NUMBER, location: 'security_section' })}
              >
                <span>Consult Security Architect</span>
              </a>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {complianceItems.map((item, i) => (
              <div key={i} className="p-4 rounded-xl bg-muted/40 border border-border/60 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-bold text-xs sm:text-sm">{item.name}</h4>
                </div>
                <Badge variant="outline" className="text-[9px] uppercase font-mono tracking-wider border-border/60 text-muted-foreground">
                  {item.citation}
                </Badge>
                <p className="text-xs text-muted-foreground leading-normal">{item.description}</p>
              </div>
            ))}
          </div>

          {/* Table-to-DPIA Architectural Anchor Callout */}
          <div className="mt-6 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="text-purple-600 dark:text-purple-400 shrink-0 w-5 h-5" />
              <div className="text-xs sm:text-sm text-foreground font-medium">
                <span className="font-bold text-purple-600 dark:text-purple-400">Table-Level DPIA Association: </span>
                Every DPIA and Data Inventory entry is directly bound to physical database schemas and tables containing PII—eliminating disconnected spreadsheets and compliance drift.
              </div>
            </div>
            <Badge className="shrink-0 text-[11px] font-mono bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
              Live Schema Proof
            </Badge>
          </div>
        </Card>
      </div>
    </section>
  )
}
