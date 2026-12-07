import { useState } from 'react'
import { Link } from 'react-router'
import { 
  ArrowLeft, 
  Building2, 
  Sparkles, 
  Award, 
  Briefcase, 
  GraduationCap, 
  CheckCircle2, 
  ChevronRight, 
  ExternalLink, 
  Cpu, 
  Quote, 
  Search,
  BadgeCheck
} from 'lucide-react'
import { leadershipTeam } from '@/data/teamMembers'
import type { TeamMember } from '@/data/teamMembers'

export default function WhoAreWe() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [expandedMemberId, setExpandedMemberId] = useState<string | null>(null)

  const filteredTeam = selectedCategory === 'all' 
    ? leadershipTeam 
    : leadershipTeam.filter(m => m.category === selectedCategory)

  return (
    <div className="pt-24 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-800 dark:text-foreground">
      {/* Breadcrumb */}
      <div className="mb-8">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-sm font-medium text-purple-700 dark:text-purple-400 hover:text-purple-900 dark:hover:text-purple-300 transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Overview
        </Link>
      </div>

      {/* Header Banner */}
      <div className="border-b border-purple-100 dark:border-border pb-12 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-200 text-xs font-semibold mb-4 shadow-2xs">
          <BadgeCheck size={14} className="text-purple-600 dark:text-purple-400" />
          <span>Founder &amp; Advisory Board</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-950 dark:text-foreground tracking-tight mb-4 leading-tight">
          Who We Are: <span className="bg-gradient-to-r from-purple-700 via-indigo-600 to-purple-800 dark:from-purple-400 dark:via-indigo-300 dark:to-purple-400 bg-clip-text text-transparent">Founder &amp; Advisory Board</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-muted-foreground max-w-3xl leading-relaxed">
          <strong>KaoinAI Pte. Ltd.</strong> is founded by Ng Tat Keong (ex-GXS Bank / NUS Computer Science) and guided by an Advisory Board of enterprise veterans who advise the startup on scaling across ASEAN&mdash;bridging{' '}
          <strong>Enterprise MDM</strong> (Oracle),{' '}
          <strong>Corporate Finance &amp; Regional Growth</strong> (Gamuda Berhad / Middle East &amp; Vietnam),{' '}
          <strong>Systems Integration &amp; Commercialization</strong> (Lead Technologies Group), and{' '}
          <strong>People &amp; Organizational Science</strong> (BioSensory Asia / NUS Ph.D.).
        </p>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-muted-foreground mt-3 font-medium">
          KaoinAI Pte. Ltd. (UEN 202637446N), incorporated in Singapore in 2026, with engineering operations in Kuala Lumpur.
        </p>

        {/* Credibility Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="p-4 rounded-xl bg-white dark:bg-card border border-purple-100 dark:border-border shadow-2xs">
            <div className="text-2xl font-black text-purple-700 dark:text-purple-400">25+ Yrs</div>
            <div className="text-xs text-slate-500 dark:text-muted-foreground font-medium mt-0.5">Enterprise Architecture Heritage</div>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-card border border-purple-100 dark:border-border shadow-2xs">
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">Zero-Egress</div>
            <div className="text-xs text-slate-500 dark:text-muted-foreground font-medium mt-0.5">Math-First Security by Design</div>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-card border border-purple-100 dark:border-border shadow-2xs">
            <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400">Tier-1 Proven</div>
            <div className="text-xs text-slate-500 dark:text-muted-foreground font-medium mt-0.5">Oracle MDM &amp; GXS Bank DNA</div>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-card border border-purple-100 dark:border-border shadow-2xs">
            <div className="text-2xl font-black text-pink-600 dark:text-pink-400">MAS TRM &amp; PDPA</div>
            <div className="text-xs text-slate-500 dark:text-muted-foreground font-medium mt-0.5">Statutory Regulatory Rigor</div>
          </div>
        </div>

        {/* Team & Architecture Session Visual */}
        <div className="mt-8 liquid-glass rounded-3xl p-2 sm:p-3 overflow-hidden">
          <div className="rounded-2xl overflow-hidden aspect-[16/9] max-h-[420px] w-full relative">
            <img
              src="/team/advisory-session.jpg"
              alt="KaoinAI Pte. Ltd. architecture and business review session"
              className="w-full h-full object-cover object-center"
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="px-3 pt-2.5 pb-1 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span className="font-medium">Architecture &amp; product strategy review — Singapore HQ &amp; Kuala Lumpur engineering</span>
            <span className="font-mono text-[11px] text-purple-700 dark:text-purple-300">KaoinAI Pte. Ltd. • UEN 202637446N</span>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-4 border-b border-slate-100 dark:border-border">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 dark:text-muted-foreground uppercase tracking-wider mr-2">Filter:</span>
          {[
            { id: 'all', label: 'Founder & Advisory Board' },
            { id: 'founder', label: 'Founder & CTO' },
            { id: 'executive', label: 'Strategy, Finance & Commercial' },
            { id: 'operations', label: 'MDM & Engineering Advisory' },
            { id: 'people', label: 'People & Talent Advisory' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === tab.id
                  ? 'bg-purple-900 dark:bg-purple-600 text-white shadow-xs'
                  : 'bg-white dark:bg-card border border-slate-200 dark:border-border text-slate-600 dark:text-muted-foreground hover:border-purple-300 hover:text-purple-900 dark:hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="text-xs text-slate-500 dark:text-muted-foreground font-medium">
          Showing {filteredTeam.length} Founder &amp; Advisors
        </div>
      </div>

      {/* Team Members List */}
      <div className="space-y-12">
        {filteredTeam.map((member: TeamMember) => {
          const isExpanded = expandedMemberId === member.id

          return (
            <article 
              key={member.id} 
              id={member.id}
              className="rounded-3xl bg-white dark:bg-card border border-purple-100 dark:border-border shadow-sm hover:shadow-md transition-shadow overflow-hidden"
            >
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Photo & Identity Column */}
                  <div className="lg:col-span-4 flex flex-col items-center sm:items-start text-center sm:text-left">
                    <div className="relative group mb-5">
                      <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden ring-4 ring-purple-100 shadow-md relative bg-slate-100">
                        <img 
                          src={member.image} 
                          alt={`${member.name} — ${member.role} at KaoinAI`}
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          loading="eager"
                          decoding="async"
                          onError={(e) => {
                            // Fallback if image fails to render
                            const target = e.currentTarget
                            target.onerror = null
                            target.src = '/apple-touch-icon.png'
                          }}
                        />
                      </div>
                      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 sm:left-4 sm:translate-x-0 px-3 py-1 rounded-full bg-purple-950 text-purple-100 text-[11px] font-semibold tracking-wide whitespace-nowrap shadow-xs border border-purple-700/50">
                        {member.avatarBadge}
                      </div>
                    </div>

                    <div className="mt-2 w-full">
                      <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                        <h2 className="text-2xl font-black text-slate-950 dark:text-foreground tracking-tight">
                          {member.name}
                        </h2>
                        {member.chineseName && (
                          <span className="text-sm font-semibold text-slate-500 dark:text-muted-foreground">
                            ({member.chineseName})
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-bold text-purple-700 dark:text-purple-400 mt-1">
                        {member.role}
                      </div>

                      {/* Prior Experience Pill */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 mt-3 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-900 dark:text-purple-200 border border-purple-200/80 dark:border-purple-800 text-xs font-semibold">
                        <Building2 size={13} className="text-purple-600 shrink-0" />
                        <span>{member.priorExperienceBadge}</span>
                      </div>

                      {/* Public Verification Links */}
                      {member.publicRecordLinks && member.publicRecordLinks.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-slate-100 text-left w-full">
                          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                            <Search size={11} /> Verified Public History
                          </div>
                          <ul className="space-y-1.5 text-xs text-slate-600">
                            {member.publicRecordLinks.map((rec, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <CheckCircle2 size={12} className="text-emerald-600 shrink-0 mt-0.5" />
                                <div>
                                  <span className="font-semibold text-slate-800">{rec.label}</span>
                                  {rec.note && <p className="text-[11px] text-slate-500">{rec.note}</p>}
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Biography & Cool JD Column */}
                  <div className="lg:col-span-8 space-y-6">
                    
                    {/* Previous Career History Snippet */}
                    <div className="bg-slate-50/80 dark:bg-muted/40 rounded-2xl p-5 border border-slate-200/70 dark:border-border">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-muted-foreground uppercase tracking-wider mb-2">
                        <Briefcase size={14} className="text-purple-600 dark:text-purple-400" />
                        Previous Industry Track Record &amp; Heritage
                      </div>
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        {member.previousHistorySnippet}
                      </p>
                    </div>

                    {/* Advisory / Founder Profile */}
                    <div className="bg-gradient-to-br from-purple-50/60 via-white to-purple-50/30 dark:from-purple-950/30 dark:via-card dark:to-background rounded-2xl p-6 border border-purple-200/80 dark:border-border relative overflow-hidden">
                      <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 text-purple-200/30 dark:text-purple-500/10 pointer-events-none">
                        <Cpu size={140} />
                      </div>

                      <div className="relative z-10">
                        <div className="flex items-center gap-2 text-xs font-bold text-purple-900 dark:text-purple-300 uppercase tracking-wider mb-1.5">
                          <Sparkles size={14} className="text-purple-600 dark:text-purple-400" />
                          {member.category === 'founder'
                            ? 'Founder Role & Product Mandate'
                            : 'Advisory Board Focus for KaoinAI Pte. Ltd.'}
                        </div>
                        <h3 className="text-lg font-bold text-slate-950 dark:text-foreground mb-3">
                          {member.jd.tagline}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-muted-foreground leading-relaxed mb-4">
                          <strong>Mission:</strong> {member.jd.mission}
                        </p>

                        {/* Focus Areas */}
                        <div className="mb-4">
                          <div className="text-xs font-semibold text-purple-950 dark:text-purple-200 uppercase tracking-wide mb-2">
                            {member.category === 'founder' ? 'Key Founding Mandates:' : 'Key Advisory Focus Areas:'}
                          </div>
                          <div className="grid sm:grid-cols-2 gap-2">
                            {member.jd.mandate.map((mItem, idx) => (
                              <div key={idx} className="flex items-start gap-2 bg-white/90 dark:bg-background/70 p-2.5 rounded-xl border border-purple-100 dark:border-border text-xs text-slate-700 dark:text-slate-200 font-medium">
                                <CheckCircle2 size={14} className="text-purple-600 shrink-0 mt-0.5" />
                                <span>{mItem}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Expandable Core Responsibilities & Philosophy */}
                        <div className="space-y-3">
                          <button
                            onClick={() => setExpandedMemberId(isExpanded ? null : member.id)}
                            className="text-xs font-bold text-purple-700 hover:text-purple-900 inline-flex items-center gap-1 transition-colors"
                          >
                            <span>
                              {isExpanded
                                ? 'Collapse Profile Details'
                                : member.category === 'founder'
                                  ? 'View Full Responsibilities & Focus Areas'
                                  : 'View How They Advise KaoinAI Pte. Ltd.'}
                            </span>
                            <ChevronRight size={14} className={`transform transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                          </button>

                          {isExpanded && (
                            <div className="mt-4 pt-4 border-t border-purple-200/60 space-y-4 text-xs leading-relaxed text-slate-700 animate-in fade-in duration-200">
                              <div>
                                <h4 className="font-bold text-slate-900 mb-2">
                                  {member.category === 'founder'
                                    ? 'Core Responsibilities:'
                                    : 'How They Advise KaoinAI Pte. Ltd.:'}
                                </h4>
                                <ul className="space-y-1.5 list-disc list-inside text-slate-600">
                                  {member.jd.responsibilities.map((resp, i) => (
                                    <li key={i}>{resp}</li>
                                  ))}
                                </ul>
                              </div>

                              <div>
                                <h4 className="font-bold text-slate-900 mb-2">Core Focus Areas:</h4>
                                <div className="flex flex-wrap gap-1.5">
                                  {member.jd.keyFocusAreas.map((focus, i) => (
                                    <span key={i} className="px-2.5 py-1 rounded-md bg-white border border-purple-200 text-purple-900 font-medium">
                                      {focus}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Leadership Quote */}
                        <div className="mt-5 p-4 rounded-xl bg-purple-950 text-purple-100 text-xs italic leading-relaxed border border-purple-800 flex items-start gap-3">
                          <Quote size={20} className="text-purple-400 shrink-0 mt-0.5" />
                          <p>{member.jd.leadershipPhilosophy}</p>
                        </div>
                      </div>
                    </div>

                    {/* Career Timeline Highlight */}
                    <div>
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                        <GraduationCap size={14} className="text-purple-600" />
                        Executive Career Milestones
                      </div>
                      <div className="space-y-2.5">
                        {member.careerHighlights.map((hl, idx) => (
                          <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs">
                            <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                              <span className="font-bold text-slate-900">{hl.role}</span>
                              <span className="px-2 py-0.5 rounded bg-purple-100/70 text-purple-900 font-medium text-[11px]">
                                {hl.period}
                              </span>
                            </div>
                            <div className="text-slate-500 font-medium mb-1">
                              {hl.company} {hl.location ? `• ${hl.location}` : ''}
                            </div>
                            <p className="text-slate-600 leading-normal">
                              {hl.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Skills & Badges */}
                    <div className="pt-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-semibold text-slate-400 mr-1">Domain Competencies:</span>
                        {member.skills.map((skill, idx) => (
                          <span 
                            key={idx}
                            className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-purple-100 text-slate-700 hover:text-purple-900 text-xs font-medium transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {/* Strategic Synthesis: Why This Leadership Composition Matters */}
      <section className="mt-16 rounded-3xl bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white p-8 sm:p-12 shadow-xl border border-purple-800/40 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/60 border border-purple-500/40 text-purple-200 text-xs font-semibold mb-4">
            <Award size={14} className="text-purple-400" />
            <span>The KaoinAI Pte. Ltd. Advantage</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-4">
            Why Our Founder &amp; Advisory Board Guide KaoinAI Pte. Ltd. Forward
          </h2>
          <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed mb-8">
            Building a deep-tech startup for growing ASEAN businesses requires both hands-on engineering and seasoned commercial judgment. 
            Founder <strong>Ng Tat Keong</strong> leads product architecture and zero-egress database internals, advised by 
            <strong> Tony Boyle</strong> (Oracle MDM &amp; product clarity), 
            <strong> Yip Foo Kiong</strong> (systems integration &amp; go-to-market), 
            <strong> Dennis Ng</strong> (corporate finance &amp; ASEAN expansion), 
            <strong> Eric Qian</strong> (commercial partnerships), 
            <strong> Jonathan Jin</strong> (data infrastructure), and 
            <strong> Dr. Lena Goh</strong> (people &amp; startup culture).
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <h3 className="font-bold text-sm text-purple-300 mb-1">Zero-Raw-Data Replication</h3>
              <p className="text-xs text-purple-100/70 leading-relaxed">
                Our database query planners interface strictly with schema catalogs (information_schema). Customer records never cross enterprise firewalls.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <h3 className="font-bold text-sm text-purple-300 mb-1">Living Statutory Compliance</h3>
              <p className="text-xs text-purple-100/70 leading-relaxed">
                Direct statutory execution under Singapore PDPA &sect;13, MAS TRM cyber-hygiene, and GDPR Article 30 without manual paperwork.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-purple-950 font-bold text-sm hover:bg-purple-100 transition-colors shadow-md"
            >
              Book a Walkthrough with KaoinAI
              <ChevronRight size={16} />
            </Link>
            <Link
              to="/security"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-900/50 hover:bg-purple-900 text-purple-200 font-semibold text-sm border border-purple-500/40 transition-colors"
            >
              Read Security Whitepaper
              <ExternalLink size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
