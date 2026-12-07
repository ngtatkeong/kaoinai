import { ArrowRight, PlayCircle, AlertTriangle, CheckCircle2, Lock, ShieldCheck } from 'lucide-react'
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
          {/* Left Column: Clear Benefit H1 + Plain-English What It Does (Zero Acronyms) */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-mono font-semibold tracking-wider uppercase text-purple-700 dark:text-purple-400">
              For IT, Data &amp; Operations Teams
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]">
              Stop arguing over conflicting numbers from the same database.
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              KaoinAI is an automated data catalog that documents every table in plain English, hides sensitive customer details, and keeps audit records ready inside your own network.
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
                  Runs inside your own network. Setup instructions sent within 2 working days.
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
                  Explore the live dashboards yourself — no sign-up required.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Recognizable Problem -> Solution Glass Card */}
          <div className="lg:col-span-6">
            <div className="liquid-glass rounded-3xl text-card-foreground p-6 sm:p-8 space-y-5">
              <div className="border-b border-border/60 pb-4 space-y-1">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
                  A Problem Most Companies Recognise
                </div>
                <div className="text-base font-bold text-foreground">
                  Same database. Two different answers.
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 backdrop-blur-md flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-foreground">Without KaoinAI</div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Marketing calculates churn at 4%, while Finance says it is 19% — because nobody documented what the raw columns mean.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/55 dark:bg-white/5 border border-white/70 dark:border-white/10 backdrop-blur-md flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-foreground">1. One Agreed Definition</div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      KaoinAI reads your database structure and keeps plain-English table definitions up to date so every team reports the same number.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/55 dark:bg-white/5 border border-white/70 dark:border-white/10 backdrop-blur-md flex items-start gap-3">
                  <Lock className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-foreground">2. Sensitive Details Hidden Automatically</div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Customer IDs, phone numbers, and payment fields are flagged and masked before reports or AI tools see them.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/55 dark:bg-white/5 border border-white/70 dark:border-white/10 backdrop-blur-md flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-foreground">3. Audit Records Always Current</div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Compliance inventories stay tied to real tables and alert you when developers change a column.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                <span>Runs inside your own servers</span>
                <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                  0 bytes customer data exported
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
