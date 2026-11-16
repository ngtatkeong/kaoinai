import { type ReactNode } from 'react'

interface TerminalWindowProps {
  title?: string
  statusBadge?: string
  latencyBadge?: string
  children: ReactNode
  className?: string
  actions?: ReactNode
}

export function TerminalWindow({
  title = 'kaoin-ast-validator --sandbox',
  statusBadge = 'Deterministic Engine',
  latencyBadge = '<15ms',
  children,
  className = '',
  actions,
}: TerminalWindowProps) {
  return (
    <div
      className={`rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl overflow-hidden font-mono text-xs flex flex-col ${className}`}
    >
      {/* Top Chrome Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900/90 border-b border-zinc-800/80 select-none">
        <div className="flex items-center gap-2">
          {/* Traffic light dots */}
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-600/40" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600/40" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600/40" />
          </div>
          <span className="text-[11px] text-zinc-400 font-semibold tracking-wide ml-2 truncate max-w-[180px] sm:max-w-xs">
            {title}
          </span>
        </div>

        {/* Status badges / Action slots */}
        <div className="flex items-center gap-2">
          {actions}
          <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] uppercase tracking-wider font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {statusBadge}
          </div>
          {latencyBadge && (
            <div className="hidden md:block px-2 py-0.5 rounded-md bg-zinc-800/80 text-zinc-400 text-[10px]">
              {latencyBadge}
            </div>
          )}
        </div>
      </div>

      {/* Terminal Body */}
      <div className="p-3 sm:p-4 flex-grow overflow-x-auto scrollbar-thin scrollbar-thumb-zinc-800">
        {children}
      </div>
    </div>
  )
}

export default TerminalWindow
