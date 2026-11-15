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
  Mail, 
  ChevronRight, 
  ExternalLink, 
  Cpu, 
  Quote, 
  Search,
  BadgeCheck
} from 'lucide-react'
import { leadershipTeam } from '@/data/teamMembers'
import type { TeamMember } from '@/data/teamMembers'
import { trackEvent } from '@/lib/analytics'

export default function WhoAreWe() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [expandedMemberId, setExpandedMemberId] = useState<string | null>(null)

  const filteredTeam = selectedCategory === 'all' 
    ? leadershipTeam 
    : leadershipTeam.filter(m => m.category === selectedCategory)

  const handleConsultationClick = (memberName: string) => {
    trackEvent('click_cta', { location: 'team_page', label: `consultation_${memberName}` })
  }

  return (
    <div className="pt-24 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-slate-800">
      {/* Breadcrumb */}
      <div className="mb-8">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-sm font-medium text-purple-700 hover:text-purple-900 transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Overview
        </Link>
      </div>

      {/* Header Banner */}
      <div className="border-b border-purple-100 pb-12 mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-900 text-xs font-semibold mb-4 shadow-2xs">
          <BadgeCheck size={14} className="text-purple-600" />
          <span>Executive Leadership &amp; Board of Governance</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight mb-4 leading-tight">
          Who We Are: The Minds Behind <span className="bg-gradient-to-r from-purple-700 via-indigo-600 to-purple-800 bg-clip-text text-transparent">Living Data Governance</span>
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-3xl leading-relaxed">
          KaoinAI brings together proven enterprise veterans bridging decades of 
          <strong> Tier-1 Enterprise MDM</strong> (Oracle), 
          <strong> Large-Scale Systems Integration</strong> (Lead Technologies Group China), 
          <strong> Regulated Digital Bank Data Governance</strong> (GXS Bank / NUS Computer Science), and 
          <strong> Cognitive Human Capital</strong> (BioSensory Asia / NUS Ph.D.).
        </p>

        {/* Credibility Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="p-4 rounded-xl bg-white border border-purple-100 shadow-2xs">
            <div className="text-2xl font-black text-purple-700">25+ Yrs</div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">Enterprise Architecture Heritage</div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-purple-100 shadow-2xs">
            <div className="text-2xl font-black text-emerald-600">Zero-Egress</div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">Math-First Security by Design</div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-purple-100 shadow-2xs">
            <div className="text-2xl font-black text-indigo-600">Tier-1 Proven</div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">Oracle MDM &amp; GXS Bank DNA</div>
          </div>
          <div className="p-4 rounded-xl bg-white border border-purple-100 shadow-2xs">
            <div className="text-2xl font-black text-pink-600">MAS TRM &amp; PDPA</div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">Statutory Regulatory Rigor</div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-4 border-b border-slate-100">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-2">Filter Roles:</span>
          {[
            { id: 'all', label: 'Entire Leadership' },
            { id: 'executive', label: 'CEO & Corporate' },
            { id: 'founder', label: 'Founder & CTO' },
            { id: 'operations', label: 'COO & Operations' },
            { id: 'people', label: 'People & Culture' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedCategory === tab.id
                  ? 'bg-purple-900 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-purple-300 hover:text-purple-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="text-xs text-slate-500 font-medium">
          Showing {filteredTeam.length} Key Executives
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
              className="rounded-3xl bg-white border border-purple-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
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
                          loading="lazy"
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
                        <h2 className="text-2xl font-black text-slate-950 tracking-tight">
                          {member.name}
                        </h2>
                        {member.chineseName && (
                          <span className="text-sm font-semibold text-slate-500">
                            ({member.chineseName})
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-bold text-purple-700 mt-1">
                        {member.role}
                      </div>

                      {/* Prior Experience Pill */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 mt-3 rounded-lg bg-purple-50 text-purple-900 border border-purple-200/80 text-xs font-semibold">
                        <Building2 size={13} className="text-purple-600 shrink-0" />
                        <span>{member.priorExperienceBadge}</span>
                      </div>

                      {/* Action Links */}
                      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center sm:justify-start gap-3 w-full">
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-purple-900 bg-slate-50 hover:bg-purple-50 px-3 py-1.5 rounded-lg border border-slate-200 transition-colors"
                          >
                            <Mail size={13} className="text-purple-600" />
                            {member.email}
                          </a>
                        )}
                        <Link
                          to="/contact"
                          onClick={() => handleConsultationClick(member.name)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-purple-700 hover:bg-purple-800 px-3.5 py-1.5 rounded-lg shadow-2xs transition-colors"
                        >
                          Book 1-on-1 Session
                          <ChevronRight size={13} />
                        </Link>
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
                    <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-200/70">
                      <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                        <Briefcase size={14} className="text-purple-600" />
                        Previous Industry Track Record &amp; Heritage
                      </div>
                      <p className="text-sm leading-relaxed text-slate-700">
                        {member.previousHistorySnippet}
                      </p>
                    </div>

                    {/* Cool Job Description / Leadership Profile */}
                    <div className="bg-gradient-to-br from-purple-50/60 via-white to-purple-50/30 rounded-2xl p-6 border border-purple-200/80 relative overflow-hidden">
                      <div className="absolute top-0 right-0 transform translate-x-4 -translate-y-4 text-purple-200/30 pointer-events-none">
                        <Cpu size={140} />
                      </div>

                      <div className="relative z-10">
                        <div className="flex items-center gap-2 text-xs font-bold text-purple-900 uppercase tracking-wider mb-1.5">
                          <Sparkles size={14} className="text-purple-600" />
                          Official Role &amp; Executive Mandate (Cool JD)
                        </div>
                        <h3 className="text-lg font-bold text-slate-950 mb-3">
                          {member.jd.tagline}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mb-4">
                          <strong>Strategic Mission:</strong> {member.jd.mission}
                        </p>

                        {/* Executive Mandates */}
                        <div className="mb-4">
                          <div className="text-xs font-semibold text-purple-950 uppercase tracking-wide mb-2">
                            Key Strategic Mandates:
                          </div>
                          <div className="grid sm:grid-cols-2 gap-2">
                            {member.jd.mandate.map((mItem, idx) => (
                              <div key={idx} className="flex items-start gap-2 bg-white/90 p-2.5 rounded-xl border border-purple-100 text-xs text-slate-700 font-medium">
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
                            <span>{isExpanded ? 'Collapse Full Leadership Profile' : 'View Full Responsibilities & Focus Areas'}</span>
                            <ChevronRight size={14} className={`transform transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                          </button>

                          {isExpanded && (
                            <div className="mt-4 pt-4 border-t border-purple-200/60 space-y-4 text-xs leading-relaxed text-slate-700 animate-in fade-in duration-200">
                              <div>
                                <h4 className="font-bold text-slate-900 mb-2">Core Daily Responsibilities:</h4>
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
            <span>The KaoinAI Advantage</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-4">
            Why Our Multi-Disciplinary Leadership Solves Enterprise AI Data Governance
          </h2>
          <p className="text-sm sm:text-base text-purple-200/80 leading-relaxed mb-8">
            Data governance fails when treated purely as an IT infrastructure project or an isolated legal compliance exercise. 
            By marrying <strong>Oracle-grade Master Data Management rigor (Tony Boyle)</strong> with 
            <strong> cross-border systems integration agility (Yip Foo Kiong)</strong>, 
            <strong> mathematical zero-egress database internals (Ng Tat Keong)</strong>, and 
            <strong> cognitive organizational science (Dr. Lena Goh)</strong>, KaoinAI delivers the only living knowledgebase that engineering, legal, and executive boards universally trust.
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
              Consult with Our Leadership Team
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
