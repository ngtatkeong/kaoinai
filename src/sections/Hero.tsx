import { ArrowRight, PlayCircle, Database, ShieldCheck, Lock, FileCheck2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { trackEvent } from '@/lib/analytics'

export function Hero() {
  const scrollToSection = (id: string, label: string) => {
    trackEvent('click_cta', {
      location: 'hero',
      label,
    })
    const el = document.getElementById(id)
    if (el) {
      const header = document.querySelector('header')
      const headerHeight = header ? header.getBoundingClientRect().height : 76
      const y = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 12
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
    }
  }

  return (
    <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 border-b border-border/60 bg-gradient-to-br from-purple-50/90 via-background to-indigo-50/80 dark:from-purple-950/30 dark:via-background dark:to-indigo-950/30 text-foreground overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />
      <div className="absolute top-12 right-8 w-[440px] h-[440px] bg-gradient-to-br from-purple-500/45 via-fuchsia-400/35 to-indigo-500/40 dark:from-purple-500/40 dark:to-indigo-500/35 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-16 right-1/4 w-80 h-80 bg-gradient-to-tr from-emerald-400/35 via-sky-400/30 to-purple-500/35 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Plain-English Option A Hero */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-mono font-semibold tracking-wider uppercase text-purple-700 dark:text-purple-400">
              For IT, Data &amp; Security Teams in Singapore &amp; ASEAN
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">
              Document, mask, and audit your databases — inside your network.
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Know what every table means, hide customer NRICs automatically, and keep PDPA &amp; MAS TRM audit records ready without raw data leaving your servers.
            </p>

            {/* Primary & Secondary CTAs with explicit next-step expectations */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1.5">
                <Button
                  size="lg"
                  onClick={() => scrollToSection('pilot', 'hero_start_14_day_pilot')}
                  className="w-full gap-2 text-sm font-semibold h-11 px-5 shadow-sm"
                >
                  <span>Start 14-day pilot</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <p className="text-xs text-muted-foreground leading-snug">
                  Self-hosted in your VPC or on-premises. Setup instructions sent within 2 working days.
                </p>
              </div>

              <div className="space-y-1.5">
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => scrollToSection('product-tour', 'hero_see_product_tour')}
                  className="w-full gap-2 text-sm font-semibold h-11 px-5 border-border/80 hover:bg-muted/60"
                >
                  <PlayCircle className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                  <span>See the product tour</span>
                </Button>
                <p className="text-xs text-muted-foreground leading-snug">
                  The actual dashboards — lineage, DPIA/RoPA, catalog and masking. No sign-up.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Clean, Scannable Liquid Glass Card */}
          <div className="lg:col-span-6">
            <div className="liquid-glass rounded-3xl text-card-foreground p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between border-b border-border/60 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 flex items-center justify-center">
                    <Database className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-foreground">Your Database Estate</div>
                    <div className="text-xs text-muted-foreground">PostgreSQL • Snowflake • MySQL • BigQuery</div>
                  </div>
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                  Read-only
                </span>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-white/55 dark:bg-white/5 border border-white/70 dark:border-white/10 backdrop-blur-md flex items-start gap-3">
                  <FileCheck2 className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-foreground">1. Plain-English Table Definitions</div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Every column documented automatically so Marketing and Finance use the same numbers.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/55 dark:bg-white/5 border border-white/70 dark:border-white/10 backdrop-blur-md flex items-start gap-3">
                  <Lock className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-foreground">2. Automatic NRIC &amp; PII Masking</div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Sensitive columns flagged and masked (e.g. <code className="font-mono">S*****123A</code>) before anyone or any AI sees them.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/55 dark:bg-white/5 border border-white/70 dark:border-white/10 backdrop-blur-md flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-foreground">3. Live PDPA &amp; MAS TRM Audit Records</div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      DPIAs and data inventories stay bound to physical tables and update when schemas change.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                <span>Runs inside your VPC or on-premises</span>
                <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                  0 bytes raw data exported
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
