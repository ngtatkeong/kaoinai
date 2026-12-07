import { Link } from 'react-router'
import { ShieldCheck, Lock, EyeOff, Server, Cpu, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { trackEvent } from '@/lib/analytics'

const securityPillars = [
  {
    icon: EyeOff,
    title: 'Zero Raw Data Copied',
    badge: 'Structure Only',
    description:
      'KaoinAI reads only your table structure and column names. Customer phone numbers, invoices, and financial ledgers never leave your company servers.',
  },
  {
    icon: Cpu,
    title: 'Never Used to Train AI',
    badge: 'Zero-Retention SLA',
    description:
      'Strict contractual zero-retention guarantee. Your proprietary queries, table structures, and business definitions are never stored or used to train public AI models.',
  },
  {
    icon: Lock,
    title: 'Bank-Grade Encryption',
    badge: 'TLS 1.3 & AES-256',
    description:
      'All connections use modern TLS 1.3 in transit and AES-256 encryption at rest with strict key isolation, protecting your system configuration at every step.',
  },
  {
    icon: Server,
    title: 'Runs Inside Your Network',
    badge: 'Zero Outbound Egress',
    description:
      'Deploy inside your own company servers or private cloud (AWS, Azure, or Google Cloud) with zero external data dependencies.',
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
            Data Protection &amp; Trust
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Your Customer &amp; Financial Data Never Leaves Your Servers
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed">
            Privacy and audit records stay tied to your real database tables and update automatically whenever IT changes a system.
          </p>
        </div>

        {/* Security Architecture Visual */}
        <div className="max-w-3xl mx-auto liquid-glass rounded-3xl p-2 sm:p-3 overflow-hidden">
          <div className="rounded-2xl overflow-hidden">
            <img
              src="/security-architecture.jpg"
              alt="KaoinAI zero-egress security perimeter diagram"
              className="w-full max-h-[300px] object-cover object-center"
              loading="lazy"
              decoding="async"
            />
          </div>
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

        {/* Plain-English Regional Privacy Summary + Link to Trust Layer (/security) */}
        <Card className="p-6 sm:p-8 liquid-glass text-card-foreground flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
              <ShieldCheck className="w-4 h-4" />
              <span>ASEAN Privacy Alignment &amp; IT Security Proof</span>
            </div>
            <p className="text-sm font-medium text-foreground leading-relaxed">
              Built to align with Malaysia PDPA, Indonesia UU PDP, Thailand PDPA, Philippines DPA, and Vietnam PDPD, alongside ISO/IEC 27701 and SOC 2 Type II controls.
            </p>
            <p className="text-xs text-muted-foreground">
              Forward the full technical architecture, encryption specs, and NDA security pack directly to your IT lead.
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
