import { Link } from 'react-router'
import { ShieldCheck, Lock, EyeOff, Server, Cpu, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { trackEvent } from '@/lib/analytics'

const securityPillars = [
  {
    icon: EyeOff,
    title: 'Zero Raw Data Stored',
    badge: 'Metadata Only',
    description:
      'Operates exclusively on schema metadata, column definitions, and AST syntax trees. Customer records and financial ledgers never leave your private database perimeter.',
  },
  {
    icon: Cpu,
    title: 'Zero AI Model Training',
    badge: 'Zero-Retention SLA',
    description:
      'Strict contractual zero-retention SLAs. Proprietary queries, table structures, and corporate vocabulary are never stored or used to fine-tune public LLMs.',
  },
  {
    icon: Lock,
    title: 'Cryptographic Isolation',
    badge: 'TLS 1.3 & AES-256-GCM',
    description:
      'TLS 1.3 with forward secrecy in transit; in-memory configuration caching secured with AES-256-GCM envelope encryption and dual-custodian key management.',
  },
  {
    icon: Server,
    title: 'Air-Gapped Sovereign VPC',
    badge: 'Zero Outbound Egress',
    description:
      'Deployable as an isolated sovereign container in AWS (ap-southeast-1), Azure, or Google Cloud VPC, or on-premises without external network dependencies.',
  },
]

export default function SecurityTrust() {
  return (
    <section
      id="security"
      className="relative overflow-hidden py-16 sm:py-24 bg-gradient-to-br from-purple-50/60 via-muted/30 to-indigo-50/60 dark:from-purple-950/20 dark:via-muted/20 dark:to-indigo-950/20 border-b border-border/60 scroll-mt-20 text-foreground"
    >
      <div className="absolute top-16 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 w-80 h-80 bg-emerald-400/15 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
            Security &amp; Compliance Summary
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Your Customer Data Never Leaves Your VPC
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            DPIAs and your data inventory, bound to the physical tables they describe, updated when the schema drifts.
          </p>
        </div>

        {/* 4 Security Tiles (Exact Site Headings & Order) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {securityPillars.map((pillar) => {
            const Icon = pillar.icon
            return (
              <Card
                key={pillar.title}
                className="p-6 liquid-glass text-card-foreground flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge
                      variant="outline"
                      className="text-[10px] uppercase font-mono tracking-wider border-border/80"
                    >
                      {pillar.badge}
                    </Badge>
                  </div>
                  <h3 className="text-base font-bold mb-2">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Plain-English Statute Summary + Link to Trust Layer (/security) */}
        <Card className="p-6 sm:p-8 liquid-glass text-card-foreground flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Regulatory Alignment &amp; Trust Layer</span>
            </div>
            <p className="text-sm font-medium text-foreground leading-relaxed">
              Blueprints map directly to Singapore MAS TRM Sections 11 &amp; 12 and Singapore PDPA Sections 4(2) &amp; 24, with table-bound DPIA ledgering following ISO/IEC 27701:2019 and SOC 2 Type II alignment.
            </p>
            <p className="text-xs text-muted-foreground">
              How metadata-only cataloging, retention and encryption work — and what to request under NDA.
            </p>
          </div>

          <Button asChild variant="outline" className="shrink-0 gap-2 font-semibold">
            <Link
              to="/security"
              onClick={() => trackEvent('click_security_whitepaper', { location: 'security_summary' })}
            >
              <span>See security &amp; compliance detail</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </Card>

        {/* Compact Supported Stack Strip */}
        <p className="text-xs text-muted-foreground text-center leading-relaxed">
          <strong>Supported read-only connectors:</strong> PostgreSQL • MySQL • Microsoft SQL Server • Supabase • MongoDB • Snowflake • Google BigQuery • Amazon Redshift • Databricks • Oracle NetSuite • SAP S/4HANA • Salesforce • Custom JDBC/ODBC
        </p>
      </div>
    </section>
  )
}
