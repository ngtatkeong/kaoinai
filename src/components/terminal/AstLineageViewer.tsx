import { useState } from 'react'
import {
  TERMINAL_SCENARIOS,
  type TerminalScenario,
} from '@/data/terminalScenarios'
import { TerminalWindow } from './TerminalWindow'
import { Badge } from '@/components/ui/badge'
import {
  ShieldCheck,
  Check,
  Copy,
  Terminal,
  Layers,
  Network,
  Cpu,
  ArrowRight,
} from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

interface AstLineageViewerProps {
  className?: string
  defaultScenarioId?: string
}

export function AstLineageViewer({
  className = '',
  defaultScenarioId = 'postgresql-zero-egress',
}: AstLineageViewerProps) {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(defaultScenarioId)
  const [activeStageNumber, setActiveStageNumber] = useState<number>(1)
  const [copiedStage, setCopiedStage] = useState<number | null>(null)

  const activeScenario: TerminalScenario =
    TERMINAL_SCENARIOS.find((s) => s.id === activeScenarioId) || TERMINAL_SCENARIOS[0]

  const handleScenarioChange = (id: TerminalScenario['id']) => {
    setActiveScenarioId(id)
    setActiveStageNumber(1)
    const target = TERMINAL_SCENARIOS.find((s) => s.id === id)
    if (target) {
      trackEvent('select_ast_scenario', {
        scenario_id: target.id,
        engine: target.engine,
      })
    }
  }

  const handleCopy = (text: string, stageNum: number) => {
    navigator.clipboard.writeText(text)
    setCopiedStage(stageNum)
    setTimeout(() => setCopiedStage(null), 2000)
  }

  const currentStage =
    activeScenario.stages.find((s) => s.stageNumber === activeStageNumber) ||
    activeScenario.stages[0]

  const stageIcons = [
    <Terminal key="s1" className="w-3.5 h-3.5" />,
    <Layers key="s2" className="w-3.5 h-3.5" />,
    <Network key="s3" className="w-3.5 h-3.5" />,
    <Cpu key="s4" className="w-3.5 h-3.5" />,
  ]

  return (
    <div className={`space-y-3 ${className}`}>
      {/* 3-Pill Horizontal Scenario Selector */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-zinc-900/90 border border-zinc-800/80">
        <span className="text-[11px] font-mono text-zinc-400 px-2 font-semibold">
          SCENARIO:
        </span>
        {TERMINAL_SCENARIOS.map((sc) => {
          const isActive = sc.id === activeScenarioId
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleScenarioChange(sc.id)}
              className={`text-xs font-mono px-3 py-1.5 rounded-md transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'bg-purple-600 text-white font-semibold shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
              }`}
            >
              <span>{sc.pillLabel}</span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none" />
              )}
            </button>
          )
        })}
      </div>

      {/* Terminal Shell */}
      <TerminalWindow
        title={`kaoin-engine: ${activeScenario.engine}`}
        statusBadge={activeScenario.complianceBadge}
        latencyBadge={activeScenario.latencyMetric}
      >
        <div className="space-y-3">
          {/* Scenario Overview Sub-bar */}
          <div className="p-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="space-y-0.5">
              <div className="text-[11px] text-zinc-400 font-sans">
                {activeScenario.description}
              </div>
              <div className="text-[10px] text-zinc-400 flex items-center gap-2">
                <span>Statutory Reference: {activeScenario.policySummary.auditCitation}</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <Badge
                variant="outline"
                className="text-[10px] font-mono border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
              >
                Egress: {activeScenario.policySummary.egressBytes} bytes
              </Badge>
              <Badge
                variant="outline"
                className="text-[10px] font-mono border-purple-500/30 text-purple-300 bg-purple-500/10"
              >
                {activeScenario.policySummary.status}
              </Badge>
            </div>
          </div>

          {/* 4-Stage Horizontal Pipeline Stepper */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {activeScenario.stages.map((st, idx) => {
              const isSelected = st.stageNumber === activeStageNumber
              return (
                <button
                  key={st.stageNumber}
                  type="button"
                  onClick={() => setActiveStageNumber(st.stageNumber)}
                  className={`p-2 rounded-lg border text-left transition-all ${
                    isSelected
                      ? 'border-purple-500 bg-purple-500/20 text-zinc-100 ring-1 ring-purple-500'
                      : 'border-zinc-800/80 bg-zinc-900/40 hover:bg-zinc-900/80 text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-zinc-400 flex items-center gap-1">
                      {stageIcons[idx]}
                      Stage {st.stageNumber}
                    </span>
                    {isSelected && (
                      <ArrowRight className="w-3 h-3 text-purple-400" />
                    )}
                  </div>
                  <div className="text-[11px] font-semibold leading-snug mt-0.5 text-zinc-200">
                    {st.title.replace(`Stage ${st.stageNumber}: `, '')}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Active Stage Canvas */}
          <div className="rounded-lg border border-zinc-800/80 bg-zinc-900/90 overflow-hidden">
            <div className="flex items-center justify-between px-3 py-2 bg-zinc-900 border-b border-zinc-800/60">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-purple-400" />
                <span className="text-[11px] text-zinc-300 font-semibold">
                  {currentStage.title}
                </span>
                <span className="text-[10px] text-zinc-400 hidden sm:inline">
                  — {currentStage.subtitle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(currentStage.content, currentStage.stageNumber)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-mono text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 transition-colors"
                title="Copy stage content"
              >
                {copiedStage === currentStage.stageNumber ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-3 overflow-x-auto max-h-64 sm:max-h-72 scrollbar-thin scrollbar-thumb-zinc-700">
              <pre className="text-[11px] sm:text-xs leading-relaxed font-mono text-zinc-200 whitespace-pre">
                <code>{currentStage.content}</code>
              </pre>
            </div>
          </div>

          {/* Verification Bar */}
          <div className="flex items-center justify-between pt-1 text-[11px] text-zinc-400 px-1">
            <div className="flex items-center gap-1.5 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Zero-Egress Security Gate: Operational data untouched</span>
            </div>
            <div className="hidden sm:block text-[10px] text-zinc-400">
              Deterministic AST Simulation (RFC 9293 Compliant)
            </div>
          </div>
        </div>
      </TerminalWindow>
    </div>
  )
}

export default AstLineageViewer
