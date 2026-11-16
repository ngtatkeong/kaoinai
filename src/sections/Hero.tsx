import { useState } from 'react'
import {
  ArrowRight,
  Shield,
  Database,
  Lock,
  Calendar,
  Code2,
  CheckCircle2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { trackEvent } from '@/lib/analytics'
import AstLineageViewer from '@/components/terminal/AstLineageViewer'
import CalendarBookingModal from '@/components/CalendarBookingModal'

export function Hero() {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false)

  const handleOpenCalendar = (trigger: string) => {
    trackEvent('click_cta', {
      location: 'hero',
      label: trigger,
    })
    setIsCalendarOpen(true)
  }

  const handleScrollToDemo = () => {
    trackEvent('click_cta', {
      location: 'hero',
      label: 'inspect_ast_lineage_spec',
    })
    const el = document.getElementById('interactive-demo')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 border-b border-border/60 bg-background text-foreground overflow-hidden">
      {/* Subtle institutional grid texture */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 12-Column Responsive Bento Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column (Cols 1-6): Enterprise Value Proposition & Dual CTAs */}
          <div className="lg:col-span-6 space-y-6">
            {/* Top Governance Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="outline"
                className="text-[11px] font-mono tracking-wider uppercase border-purple-500/30 bg-purple-500/10 text-purple-600 dark:text-purple-400 py-1 px-2.5"
              >
                Institutional Data Infrastructure
              </Badge>
              <Badge
                variant="outline"
                className="text-[11px] font-mono tracking-wider uppercase border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 py-1 px-2.5"
              >
                MAS TRM Sec 11/12 & PDPA Sec 24
              </Badge>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">
                Autonomous AI Data Governance &amp; Living Knowledgebase
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-muted-foreground">
                for Mission-Critical Enterprise Databases
              </p>
            </div>

            {/* Sub-description */}
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Designed for Principal Data Architects and Enterprise CISOs. Eliminate tribal knowledge,
              catalog schemas via zero-egress AST parsing in &lt;15ms, and bind real-time Data Protection
              Impact Assessments (DPIA) to physical tables. Zero raw customer data ever leaves your air-gapped VPC boundary.
            </p>

            {/* Enterprise Feature Proof Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <Card className="p-3 border-border/60 bg-muted/40 shadow-none">
                <div className="flex items-center gap-2 text-foreground font-semibold text-xs">
                  <Lock className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Zero-Egress AST</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">
                  In-memory metadata scan. 0 bytes customer data touched.
                </p>
              </Card>

              <Card className="p-3 border-border/60 bg-muted/40 shadow-none">
                <div className="flex items-center gap-2 text-foreground font-semibold text-xs">
                  <Shield className="w-4 h-4 text-purple-500 shrink-0" />
                  <span>Statutory RoPA</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">
                  Auto-mapped to Singapore PDPA &amp; MAS TRM Sec 11/12.
                </p>
              </Card>

              <Card className="p-3 border-border/60 bg-muted/40 shadow-none">
                <div className="flex items-center gap-2 text-foreground font-semibold text-xs">
                  <Database className="w-4 h-4 text-indigo-500 shrink-0" />
                  <span>0 Hallucinations</span>
                </div>
                <p className="text-[11px] text-muted-foreground mt-1">
                  Living catalog grounding prevents AI Text-to-SQL drift.
                </p>
              </Card>
            </div>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Button
                size="lg"
                onClick={() => handleOpenCalendar('hero_schedule_consultation')}
                className="gap-2 text-sm font-semibold h-11 px-5 shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                Schedule Architecture Consultation
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={handleScrollToDemo}
                className="gap-2 text-sm font-semibold h-11 px-5 border-border/80 hover:bg-muted/60"
              >
                <Code2 className="w-4 h-4 text-purple-500" />
                Inspect AST Lineage Spec
              </Button>
            </div>

            {/* Institutional Footnote Disclaimers */}
            <div className="space-y-1 pt-2 border-t border-border/40 text-[11px] text-muted-foreground font-mono">
              <div className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>
                  * Benchmark Claim: Empirically evaluated on standard TPC-H and banking database schemas (PostgreSQL 16, Snowflake Enterprise) in isolated AWS Singapore (ap-southeast-1) VPCs.
                </span>
              </div>
              <div className="text-[10px] text-muted-foreground/80 pl-5">
                Client identities, proprietary schemas, and specific transaction telemetry are anonymized under mutual Non-Disclosure Agreements (NDAs).
              </div>
            </div>
          </div>

          {/* Right Column (Cols 7-12): Interactive AST Lineage Viewer */}
          <div className="lg:col-span-6">
            <AstLineageViewer />
          </div>
        </div>
      </div>

      {/* Direct Google Calendar Booking Modal */}
      <CalendarBookingModal
        isOpen={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
      />
    </section>
  )
}

export default Hero
