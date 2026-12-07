import { useState, useRef } from 'react'
import { AlertTriangle, CheckCircle2, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { trackEvent } from '@/lib/analytics'

const GHOST_REVENUE = {
  before: {
    label: 'Without KaoinAI (Undocumented Columns)',
    codeSnippet: `Sales report:  4% customer drop-off (uses flag_3)\nFinance report: 19% customer drop-off (uses paid_at)\n2,000+ tables across ERP, POS & CRM — nobody knows which is right.`,
    issueTitle: 'Different Departments, Different Numbers',
    issueDescription:
      'Sales, Finance, and Warehouse pull from different columns across your ERP, POS, and CRM. Nobody documented what each field means.',
    impactBadge: 'Example gap: 4% Sales vs 19% Finance',
    details: [
      { label: 'Table Documentation', value: 'Stale spreadsheet or none' },
      { label: 'Churn Reported', value: '4% vs 19% (same DB)' },
      { label: 'Single Source of Truth', value: 'Missing' },
      { label: 'IT / Analyst Bottleneck', value: 'Wait 3–5 days for SQL checks' },
    ],
  },
  after: {
    label: 'With KaoinAI (Plain-English Dictionary)',
    codeSnippet: `Agreed Definition: Verified Net Customer Drop-Off\nSource: ERP + POS + Payment Ledger (matched automatically)\nSensitive customer fields masked before anyone exports.`,
    solutionTitle: 'One Agreed Business Dictionary',
    solutionDescription:
      'KaoinAI maps your 2,000+ tables into plain English, aligns department definitions, and flags when IT changes a field.',
    impactBadge: 'Single agreed number across every department',
    details: [
      { label: 'Table Documentation', value: 'Always-current dictionary' },
      { label: 'Churn Reported', value: 'One agreed number' },
      { label: 'Single Source of Truth', value: 'Tied to live tables' },
      { label: 'SQL Expertise Required', value: 'No (plain English)' },
    ],
  },
}

export default function HorrorStoryBeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const sliderContainerRef = useRef<HTMLDivElement | null>(null)

  const handlePointerMove = (clientX: number) => {
    if (!sliderContainerRef.current) return
    const rect = sliderContainerRef.current.getBoundingClientRect()
    const offsetX = clientX - rect.left
    const percent = Math.min(Math.max((offsetX / rect.width) * 100, 0), 100)
    setSliderPos(percent)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return
    handlePointerMove(e.clientX)
  }

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      handlePointerMove(e.touches[0].clientX)
    }
  }

  const scrollToTour = () => {
    trackEvent('click_cta', { location: 'problem_section', label: 'see_product_tour' })
    const el = document.getElementById('product-tour')
    if (el) {
      const header = document.querySelector('header')
      const headerHeight = header ? header.getBoundingClientRect().height : 76
      const y = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 12
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10 space-y-3">
        <p className="text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
          Why Growing SMEs Lose Confidence in Their Numbers
        </p>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
          Two teams. One database. Two different answers.
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          When Sales reports 4% customer drop-off but Finance reports 19%&mdash;and IT needs days to trace 2,000+ undocumented tables across ERP, POS, and e-commerce.
        </p>
      </div>

      {/* Keyboard-Accessible View Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1 text-xs text-muted-foreground font-mono">
        <div className="flex flex-wrap items-center gap-2">
          <span>View:</span>
          <button
            type="button"
            onClick={() => setSliderPos(100)}
            className="px-3 py-1.5 min-h-[36px] rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800 font-semibold cursor-pointer hover:bg-rose-100"
          >
            Without KaoinAI
          </button>
          <button
            type="button"
            onClick={() => setSliderPos(50)}
            className="px-3 py-1.5 min-h-[36px] rounded-lg bg-muted text-foreground border border-border font-semibold cursor-pointer hover:bg-muted/80"
          >
            Split 50/50
          </button>
          <button
            type="button"
            onClick={() => setSliderPos(0)}
            className="px-3 py-1.5 min-h-[36px] rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-semibold cursor-pointer hover:bg-emerald-100"
          >
            With KaoinAI
          </button>
        </div>
        <span className="hidden sm:inline text-purple-700 dark:text-purple-400 font-semibold">
          Drag divider or use buttons to compare
        </span>
      </div>

      {/* Interactive Before & After Slider */}
      <div
        ref={sliderContainerRef}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="relative w-full rounded-3xl overflow-hidden shadow-xl border border-border select-none min-h-[430px] sm:min-h-[390px] bg-slate-900 cursor-ew-resize"
      >
        {/* RIGHT LAYER: With KaoinAI */}
        <div
          className="relative bg-gradient-to-br from-[#0c081e] via-[#120d2d] to-[#0c081e] p-6 sm:p-8 text-white flex flex-col justify-between min-h-[430px] sm:min-h-[390px]"
          style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
        >
          <div className={sliderPos <= 5 ? 'max-w-2xl mx-auto w-full' : 'w-full md:w-[46%] ml-auto'}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold font-mono uppercase mb-3">
              <CheckCircle2 size={13} />
              <span>{GHOST_REVENUE.after.label}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
              {GHOST_REVENUE.after.solutionTitle}
            </h3>
            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              {GHOST_REVENUE.after.solutionDescription}
            </p>

            <div className="bg-black/60 rounded-xl p-3.5 border border-white/10 font-mono text-xs text-emerald-300 whitespace-pre-wrap text-left mb-4">
              {GHOST_REVENUE.after.codeSnippet}
            </div>

            <div className="grid grid-cols-2 gap-2 text-left">
              {GHOST_REVENUE.after.details.map((d, i) => (
                <div key={i} className="bg-white/5 p-2 rounded-lg border border-white/10 text-xs">
                  <span className="text-slate-400 block text-[11px]">{d.label}</span>
                  <strong className="text-emerald-300">{d.value}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className={`mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-emerald-300 font-mono ${sliderPos <= 5 ? 'max-w-2xl mx-auto w-full' : 'w-full md:w-[46%] ml-auto'}`}>
            <span>{GHOST_REVENUE.after.impactBadge}</span>
          </div>
        </div>

        {/* LEFT LAYER: Without KaoinAI */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-rose-950 via-[#1c0812] to-[#250a17] p-6 sm:p-8 text-white flex flex-col justify-between transition-all duration-75"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <div className={sliderPos >= 95 ? 'max-w-2xl mx-auto w-full' : 'w-full md:w-[46%]'}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/30 text-xs font-bold font-mono uppercase mb-3">
              <AlertTriangle size={13} />
              <span>{GHOST_REVENUE.before.label}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
              {GHOST_REVENUE.before.issueTitle}
            </h3>
            <p className="text-xs text-rose-200/80 mb-4 leading-relaxed">
              {GHOST_REVENUE.before.issueDescription}
            </p>

            <div className="bg-black/60 rounded-xl p-3.5 border border-rose-500/20 font-mono text-xs text-rose-300 whitespace-pre-wrap text-left mb-4">
              {GHOST_REVENUE.before.codeSnippet}
            </div>

            <div className="grid grid-cols-2 gap-2 text-left">
              {GHOST_REVENUE.before.details.map((d, i) => (
                <div key={i} className="bg-white/5 p-2 rounded-lg border border-rose-500/20 text-xs">
                  <span className="text-rose-200/60 block text-[11px]">{d.label}</span>
                  <strong className="text-rose-300">{d.value}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className={`mt-4 pt-3 border-t border-rose-500/20 text-xs text-rose-300 font-mono ${sliderPos >= 95 ? 'max-w-2xl mx-auto w-full' : 'w-full md:w-[46%]'}`}>
            <span>{GHOST_REVENUE.before.impactBadge}</span>
          </div>
        </div>

        {/* Divider Handle */}
        {sliderPos > 0 && sliderPos < 100 && (
          <div
            className="absolute top-0 bottom-0 w-1 bg-white/90 shadow-lg pointer-events-none"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white text-slate-900 shadow-md flex items-center justify-center text-xs font-bold">
              ↔
            </div>
          </div>
        )}
      </div>

      {/* Tour CTA */}
      <div className="mt-8 text-center space-y-1.5">
        <Button onClick={scrollToTour} variant="outline" size="lg" className="gap-2 font-semibold">
          <span>See the product tour</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
        <p className="text-xs text-muted-foreground">
          The actual dashboards — lineage, DPIA/RoPA, catalog and masking. No sign-up.
        </p>
      </div>
    </div>
  )
}
