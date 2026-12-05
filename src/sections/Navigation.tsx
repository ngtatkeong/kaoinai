import { useState, useEffect, useCallback, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { Menu, X, ChevronDown, Calendar } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import { getWhatsAppUrl, WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '@/lib/whatsapp'
import ThemeToggle from '@/components/ThemeToggle'
import CalendarBookingModal from '@/components/CalendarBookingModal'

interface NavItem {
  label: string
  href: string
  description: string
  badge?: string
  isRoute?: boolean
}

interface NavPillar {
  id: 'platform' | 'governance' | 'company' | 'resources'
  label: string
  shortLabel?: string
  items: NavItem[]
}

const NAVIGATION_TAXONOMY: NavPillar[] = [
  {
    id: 'platform',
    label: 'Platform',
    items: [
      { label: 'Product Tour', href: '#product-tour', description: 'Live UI walkthrough of lineage, DPIA/RoPA, catalog & masking' },
      { label: 'Sandbox (Simulation)', href: '#sandbox', description: 'Client-side synthetic simulation before touching your database' },
      { label: 'Zero-Egress Architecture', href: '#how-it-works', description: 'Read-only metadata mesh & 4-step deployment flow' },
      { label: 'Three Buyer Jobs', href: '#buyer-jobs', description: 'Workflows for Principal Architects, CISOs & DPOs' },
      { label: 'Database Integrations', href: '#integrations', description: 'PostgreSQL, Snowflake, BigQuery, Oracle, SAP & more' },
    ],
  },
  {
    id: 'governance',
    label: 'Governance & Security',
    shortLabel: 'Governance',
    items: [
      { label: 'Security & Trust Layer', href: '/security', description: 'Zero-egress architecture, encryption & dated status lines', isRoute: true },
      { label: 'Security & Compliance Summary', href: '#security', description: 'Four security pillars & table-bound DPIA / RoPA' },
      { label: 'Maturity & Risk Assessment', href: '#maturity-audit', description: '5-dimension DAMA & ISO/IEC 38505 readiness check' },
      { label: 'Full Maturity Audit Page', href: '/audit', description: 'Complete assessment & remediation roadmap', isRoute: true },
      { label: 'Data Protection Agreement (DPA)', href: '/dpa', description: 'Statutory clauses for enterprise data intermediaries', isRoute: true },
    ],
  },
  {
    id: 'company',
    label: 'Company',
    items: [
      { label: 'Who We Are', href: '/who-are-we', description: 'Executive leadership & board of governance', isRoute: true },
      { label: 'Case Archetypes', href: '#case-studies', description: 'Anonymised NDA deployments across regulated sectors' },
      { label: 'Compare vs Legacy', href: '#compare', description: 'Key architectural differences & TCO comparison' },
      { label: 'Contact Advisory', href: '/contact', description: 'Direct consultant advisory & enterprise inquiries', isRoute: true },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    items: [
      { label: 'Knowledge Center (Library)', href: '/blog', description: 'All 11 whitepapers & technical guides with zero sign-in', isRoute: true },
      { label: 'ROI & Risk Estimator', href: '#roi-calculator', description: 'Illustrative model with transparent formula' },
      { label: 'Technical FAQ', href: '#faq', description: '7 plain-English answers on architecture, security & pilot' },
      { label: 'Start 14-Day Pilot', href: '#pilot', description: 'On-premises / private VPC evaluation with zero egress' },
    ],
  },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [openMobileCategory, setOpenMobileCategory] = useState<string | null>('platform')
  const [isNavCalendarOpen, setIsNavCalendarOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('')
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navContainerRef = useRef<HTMLElement | null>(null)
  const location = useLocation()
  const navigate = useNavigate()

  const isLandingPage = location.pathname === '/'
  const isContactPage = location.pathname === '/contact'
  const whatsappUrl = getWhatsAppUrl()

  // Scroll detection for navbar background & ScrollSpy
  useEffect(() => {
    let ticking = false
    let lastScrolledState = false

    const updateScroll = () => {
      const scrollY = window.scrollY
      const isScrolledNow = scrollY > 15
      if (isScrolledNow !== lastScrolledState) {
        lastScrolledState = isScrolledNow
        setScrolled(isScrolledNow)
      }

      if (location.pathname !== '/') {
        setActiveSection('')
        ticking = false
        return
      }

      if (scrollY < 200) {
        setActiveSection('')
        ticking = false
        return
      }

      const header = document.querySelector('header')
      const navHeight = header ? header.clientHeight : 80

      const sectionIds = [
        'proof-band',
        'problem-solution',
        'how-it-works',
        'product-tour',
        'sandbox',
        'buyer-jobs',
        'security',
        'case-studies',
        'integrations',
        'compare',
        'roi-calculator',
        'maturity-audit',
        'pricing',
        'knowledge-center',
        'faq',
        'pilot',
      ]

      let current = ''
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el) {
          const top = el.offsetTop - navHeight - 60
          if (scrollY >= top) {
            current = sectionIds[i]
            break
          }
        }
      }
      setActiveSection(current)
      ticking = false
    }

    const handleScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateScroll)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleOutsideClick)
    return () => document.removeEventListener('mousedown', handleOutsideClick)
  }, [])

  // Close menus on route change
  const [prevPath, setPrevPath] = useState(location.pathname)
  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname)
    setMobileMenuOpen(false)
    setActiveDropdown(null)
  }

  const scrollToAnchor = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const header = document.querySelector('header')
      const headerHeight = header ? header.getBoundingClientRect().height : 76
      const y = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 12
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
    }
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    setActiveDropdown(null)

    if (href.startsWith('#')) {
      const id = href.replace('#', '')
      if (location.pathname !== '/') {
        navigate('/' + href)
      } else {
        scrollToAnchor(id)
      }
    } else if (href.startsWith('/')) {
      navigate(href)
    }
  }

  const handleDropdownEnter = (pillarId: string) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
    setActiveDropdown(pillarId)
  }

  const handleDropdownLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null)
    }, 150)
  }

  const handleTriggerKeyDown = (e: React.KeyboardEvent, pillarId: string) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault()
      if (activeDropdown === pillarId) {
        setActiveDropdown(null)
      } else {
        setActiveDropdown(pillarId)
        setTimeout(() => {
          const first = document.querySelector<HTMLAnchorElement>(`#flyout-${pillarId} a`)
          if (first) first.focus()
        }, 50)
      }
    } else if (e.key === 'Escape') {
      setActiveDropdown(null)
    }
  }

  const handleItemKeyDown = (e: React.KeyboardEvent, pillar: NavPillar, index: number) => {
    const total = pillar.items.length
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const nextIdx = (index + 1) % total
      const el = document.querySelector<HTMLAnchorElement>(`#flyout-${pillar.id} a[data-index="${nextIdx}"]`)
      if (el) el.focus()
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const prevIdx = (index - 1 + total) % total
      const el = document.querySelector<HTMLAnchorElement>(`#flyout-${pillar.id} a[data-index="${prevIdx}"]`)
      if (el) el.focus()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setActiveDropdown(null)
      const trigger = document.getElementById(`trigger-${pillar.id}`)
      if (trigger) trigger.focus()
    }
  }

  const isPillarActive = (pillar: NavPillar) => {
    return pillar.items.some((item) => {
      if (item.isRoute) {
        if (item.href === '/who-are-we') {
          return ['/who-are-we', '/about'].includes(location.pathname)
        }
        return location.pathname === item.href
      }
      return !isContactPage && activeSection === item.href.replace('#', '')
    })
  }

  const getDropdownAlignmentClass = (id: string) => {
    switch (id) {
      case 'platform':
        return 'left-0 translate-x-0'
      case 'resources':
        return 'right-0 left-auto translate-x-0'
      default:
        return 'left-1/2 -translate-x-1/2'
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled || mobileMenuOpen || activeDropdown
          ? 'liquid-glass-bar shadow-sm'
          : 'liquid-glass-bar'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            onClick={() => {
              setMobileMenuOpen(false)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-lg shrink-0 mr-2 xl:mr-4"
            aria-label="KaoinAI Home"
          >
            <img 
              fetchPriority="high" 
              decoding="async" 
              src="/logo.png" 
              alt="KaoinAI Enterprise AI Data" 
              width="160" 
              height="36" 
              className="h-8 sm:h-9 w-auto object-contain" 
            />
          </Link>

          {/* Desktop 5-Item Navigation (4 Dropdowns + Top-Level Pricing) */}
          <nav ref={navContainerRef} className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {NAVIGATION_TAXONOMY.slice(0, 2).map((pillar) => {
              const active = isPillarActive(pillar)
              const isOpen = activeDropdown === pillar.id

              return (
                <div
                  key={pillar.id}
                  className="relative"
                  onMouseEnter={() => handleDropdownEnter(pillar.id)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    id={`trigger-${pillar.id}`}
                    type="button"
                    onClick={() => {
                      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
                      setActiveDropdown(isOpen ? null : pillar.id)
                    }}
                    onKeyDown={(e) => handleTriggerKeyDown(e, pillar.id)}
                    className={`flex items-center gap-1 text-sm font-semibold tracking-wide transition-all cursor-pointer px-2.5 xl:px-3 py-1.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 ${
                      active || isOpen
                        ? 'text-purple-700 dark:text-purple-300 font-bold bg-purple-100/80 dark:bg-purple-900/40 border border-purple-200 dark:border-purple-700 shadow-2xs'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/70'
                    }`}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-controls={`flyout-${pillar.id}`}
                  >
                    <span>
                      {pillar.shortLabel ? (
                        <>
                          {pillar.shortLabel}
                          <span className="hidden xl:inline">
                            {pillar.label.replace(pillar.shortLabel, '')}
                          </span>
                        </>
                      ) : (
                        pillar.label
                      )}
                    </span>
                    <ChevronDown 
                      size={14} 
                      className={`transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} 
                    />
                  </button>

                  {/* Dropdown Flyout Panel */}
                  {isOpen && (
                    <div
                      id={`flyout-${pillar.id}`}
                      role="menu"
                      aria-labelledby={`trigger-${pillar.id}`}
                      className={`absolute top-full pt-2 w-80 z-50 animate-in fade-in slide-in-from-top-1 duration-150 ${getDropdownAlignmentClass(pillar.id)}`}
                      onMouseEnter={() => handleDropdownEnter(pillar.id)}
                      onMouseLeave={handleDropdownLeave}
                    >
                      <div className="liquid-glass text-card-foreground rounded-2xl shadow-2xl p-2.5 space-y-1">
                        {pillar.items.map((item, idx) => {
                          const isItemActive = item.isRoute
                            ? location.pathname === item.href || (item.href === '/who-are-we' && location.pathname === '/about')
                            : !isContactPage && activeSection === item.href.replace('#', '')

                          return (
                            <a
                              key={item.label}
                              data-index={idx}
                              role="menuitem"
                              href={!isLandingPage && item.href.startsWith('#') ? '/' + item.href : item.href}
                              onClick={(e) => {
                                setActiveDropdown(null)
                                handleNavClick(e, item.href)
                              }}
                              onKeyDown={(e) => handleItemKeyDown(e, pillar, idx)}
                              className={`block p-2.5 rounded-xl transition-colors group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 ${
                                isItemActive
                                  ? 'bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800'
                                  : 'hover:bg-muted/70'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className={`text-xs font-bold ${isItemActive ? 'text-purple-700 dark:text-purple-300' : 'text-foreground group-hover:text-purple-700 dark:group-hover:text-purple-300'}`}>
                                  {item.label}
                                </div>
                                {item.badge && (
                                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                                {item.description}
                              </div>
                            </a>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}

            {/* Top-Level Pricing Link (Requirement: Pricing reachable as top-level item, <= 6 nav items) */}
            <a
              href={!isLandingPage ? '/#pricing' : '#pricing'}
              onClick={(e) => handleNavClick(e, '#pricing')}
              className={`text-sm font-semibold tracking-wide transition-all cursor-pointer px-2.5 xl:px-3 py-1.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 ${
                activeSection === 'pricing'
                  ? 'text-purple-700 dark:text-purple-300 font-bold bg-purple-100/80 dark:bg-purple-900/40 border border-purple-200 dark:border-purple-700 shadow-2xs'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted/70'
              }`}
            >
              Pricing
            </a>

            {NAVIGATION_TAXONOMY.slice(2).map((pillar) => {
              const active = isPillarActive(pillar)
              const isOpen = activeDropdown === pillar.id

              return (
                <div
                  key={pillar.id}
                  className="relative"
                  onMouseEnter={() => handleDropdownEnter(pillar.id)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    id={`trigger-${pillar.id}`}
                    type="button"
                    onClick={() => {
                      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
                      setActiveDropdown(isOpen ? null : pillar.id)
                    }}
                    onKeyDown={(e) => handleTriggerKeyDown(e, pillar.id)}
                    className={`flex items-center gap-1 text-sm font-semibold tracking-wide transition-all cursor-pointer px-2.5 xl:px-3 py-1.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 ${
                      active || isOpen
                        ? 'text-purple-700 dark:text-purple-300 font-bold bg-purple-100/80 dark:bg-purple-900/40 border border-purple-200 dark:border-purple-700 shadow-2xs'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/70'
                    }`}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-controls={`flyout-${pillar.id}`}
                  >
                    <span>
                      {pillar.shortLabel ? (
                        <>
                          {pillar.shortLabel}
                          <span className="hidden xl:inline">
                            {pillar.label.replace(pillar.shortLabel, '')}
                          </span>
                        </>
                      ) : (
                        pillar.label
                      )}
                    </span>
                    <ChevronDown 
                      size={14} 
                      className={`transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180' : ''}`} 
                    />
                  </button>

                  {/* Dropdown Flyout Panel */}
                  {isOpen && (
                    <div
                      id={`flyout-${pillar.id}`}
                      role="menu"
                      aria-labelledby={`trigger-${pillar.id}`}
                      className={`absolute top-full pt-2 w-80 z-50 animate-in fade-in slide-in-from-top-1 duration-150 ${getDropdownAlignmentClass(pillar.id)}`}
                      onMouseEnter={() => handleDropdownEnter(pillar.id)}
                      onMouseLeave={handleDropdownLeave}
                    >
                      <div className="liquid-glass text-card-foreground rounded-2xl shadow-2xl p-2.5 space-y-1">
                        {pillar.items.map((item, idx) => {
                          const isItemActive = item.isRoute
                            ? location.pathname === item.href || (item.href === '/who-are-we' && location.pathname === '/about')
                            : !isContactPage && activeSection === item.href.replace('#', '')

                          return (
                            <a
                              key={item.label}
                              data-index={idx}
                              role="menuitem"
                              href={!isLandingPage && item.href.startsWith('#') ? '/' + item.href : item.href}
                              onClick={(e) => {
                                setActiveDropdown(null)
                                handleNavClick(e, item.href)
                              }}
                              onKeyDown={(e) => handleItemKeyDown(e, pillar, idx)}
                              className={`block p-2.5 rounded-xl transition-colors group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 ${
                                isItemActive
                                  ? 'bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800'
                                  : 'hover:bg-muted/70'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className={`text-xs font-bold ${isItemActive ? 'text-purple-700 dark:text-purple-300' : 'text-foreground group-hover:text-purple-700 dark:group-hover:text-purple-300'}`}>
                                  {item.label}
                                </div>
                                {item.badge && (
                                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">
                                {item.description}
                              </div>
                            </a>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          {/* Desktop Dual-Pathway Action Buttons */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
            <ThemeToggle />
            {/* Secondary Fast-Lane: WhatsApp Contact */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat with us directly on WhatsApp (${WHATSAPP_DISPLAY})`}
              onClick={(e) => {
                e.currentTarget.href = getWhatsAppUrl()
                trackEvent('click_whatsapp', { number: WHATSAPP_NUMBER, location: 'navbar_badge' })
              }}
              className="inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 rounded-lg bg-green-50 hover:bg-green-100 text-green-700 text-xs font-semibold border border-green-200/80 transition-colors shrink-0"
              title={`Chat directly on WhatsApp (${WHATSAPP_DISPLAY})`}
            >
              <svg className="w-3.5 h-3.5 fill-current text-[#25D366] shrink-0" viewBox="0 0 24 24">
                <path d="M12.031 2C6.494 2 2 6.494 2 12.031c0 1.996.586 3.86 1.602 5.438L2 22l4.695-1.574A9.99 9.99 0 0 0 12.031 22C17.568 22 22 17.506 22 12.031 22 6.494 17.568 2 12.031 2zm0 18.281c-1.742 0-3.375-.5-4.781-1.375l-.344-.219-3.234 1.078 1.094-3.156-.234-.375A8.253 8.253 0 0 1 3.75 12.031c0-4.562 3.719-8.281 8.281-8.281 4.562 0 8.281 3.719 8.281 8.281 0 4.563-3.719 8.281-8.281 8.281zm4.844-6.172c-.266-.14-1.578-.781-1.828-.875-.25-.094-.438-.14-.625.14-.188.281-.719.875-.875 1.062-.156.188-.328.203-.594.078-.266-.125-1.125-.406-2.14-1.312-.797-.703-1.328-1.578-1.484-1.844-.156-.266-.016-.406.125-.531.125-.125.266-.328.406-.484.14-.156.188-.266.281-.438.094-.172.047-.328-.031-.469-.078-.14-.625-1.516-.859-2.078-.234-.563-.469-.484-.641-.484h-.547c-.188 0-.484.078-.734.344-.25.266-.969.953-.969 2.328 0 1.375 1 2.703 1.141 2.891.14.188 1.969 3.016 4.781 4.219.672.297 1.188.469 1.609.609.672.219 1.281.188 1.766.109.547-.078 1.578-.641 1.812-1.266.234-.625.234-1.156.156-1.266-.078-.109-.266-.172-.531-.312z" />
              </svg>
              <span className="hidden xl:inline">WhatsApp: {WHATSAPP_NUMBER}</span>
            </a>

            {/* Primary High-Intent: Calendar Booking */}
            <button
              type="button"
              onClick={() => {
                trackEvent('click_cta', { location: 'navbar', label: 'Nav Book Consultation' })
                setIsNavCalendarOpen(true)
              }}
              className="inline-flex items-center gap-1.5 bg-gradient-brand text-white hover:opacity-95 text-xs font-semibold px-3.5 xl:px-4 py-2 shadow-xs rounded-lg transition-all shrink-0 cursor-pointer"
            >
              <Calendar size={13} />
              <span>Book Consultation</span>
            </button>
          </div>

          {/* Mobile Actions: WhatsApp Quick Icon + Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp (${WHATSAPP_DISPLAY})`}
              onClick={(e) => {
                e.currentTarget.href = getWhatsAppUrl()
                trackEvent('click_whatsapp', { number: WHATSAPP_NUMBER, location: 'mobile_nav_icon' })
              }}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-green-100 text-[#1da851] border border-green-300 shadow-xs active:scale-95 transition-transform"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 2C6.494 2 2 6.494 2 12.031c0 1.996.586 3.86 1.602 5.438L2 22l4.695-1.574A9.99 9.99 0 0 0 12.031 22C17.568 22 22 17.506 22 12.031 22 6.494 17.568 2 12.031 2zm0 18.281c-1.742 0-3.375-.5-4.781-1.375l-.344-.219-3.234 1.078 1.094-3.156-.234-.375A8.253 8.253 0 0 1 3.75 12.031c0-4.562 3.719-8.281 8.281-8.281 4.562 0 8.281 3.719 8.281 8.281 0 4.563-3.719 8.281-8.281 8.281zm4.844-6.172c-.266-.14-1.578-.781-1.828-.875-.25-.094-.438-.14-.625.14-.188.281-.719.875-.875 1.062-.156.188-.328.203-.594.078-.266-.125-1.125-.406-2.14-1.312-.797-.703-1.328-1.578-1.484-1.844-.156-.266-.016-.406.125-.531.125-.125.266-.328.406-.484.14-.156.188-.266.281-.438.094-.172.047-.328-.031-.469-.078-.14-.625-1.516-.859-2.078-.234-.563-.469-.484-.641-.484h-.547c-.188 0-.484.078-.734.344-.25.266-.969.953-.969 2.328 0 1.375 1 2.703 1.141 2.891.14.188 1.969 3.016 4.781 4.219.672.297 1.188.469 1.609.609.672.219 1.281.188 1.766.109.547-.078 1.578-.641 1.812-1.266.234-.625.234-1.156.156-1.266-.078-.109-.266-.172-.531-.312z" />
              </svg>
            </a>

            <button
              type="button"
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 border border-gray-200 shadow-xs transition-colors"
              aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen)
                if (!mobileMenuOpen) {
                  // Pre-expand the active pillar or default to platform
                  const active = NAVIGATION_TAXONOMY.find((p) => isPillarActive(p))
                  setOpenMobileCategory(active ? active.id : 'platform')
                }
              }}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (4-Pillar Accordion Hierarchy) */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden border-t border-gray-100 bg-white px-4 py-3 shadow-xl border-b border-gray-200 animate-in fade-in slide-in-from-top-2 duration-200 max-h-[80vh] overflow-y-auto" 
          style={{ backgroundColor: '#ffffff', opacity: 1 }}
        >
          <div className="space-y-2">
            {NAVIGATION_TAXONOMY.map((pillar) => {
              const isAccordionOpen = openMobileCategory === pillar.id
              const active = isPillarActive(pillar)

              return (
                <div key={pillar.id} className="border border-gray-100 rounded-xl overflow-hidden bg-slate-50/50">
                  {/* 44px Minimum Touch Target Accordion Header */}
                  <button
                    type="button"
                    onClick={() => setOpenMobileCategory(isAccordionOpen ? null : pillar.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-3 text-left transition-colors min-h-[44px] ${
                      active
                        ? 'bg-purple-100/70 text-[#5b2d6e] font-bold'
                        : 'text-gray-800 font-semibold hover:bg-purple-50/50'
                    }`}
                  >
                    <span className="text-sm">{pillar.label}</span>
                    <ChevronDown 
                      size={16} 
                      className={`text-gray-400 transition-transform duration-200 shrink-0 ${isAccordionOpen ? 'rotate-180 text-purple-700' : ''}`} 
                    />
                  </button>

                  {/* Accordion Body */}
                  {isAccordionOpen && (
                    <div className="bg-white p-1 space-y-0.5 border-t border-gray-100 animate-in fade-in duration-150">
                      {pillar.items.map((item) => {
                        const isItemActive = item.isRoute
                          ? location.pathname === item.href || (item.href === '/who-are-we' && location.pathname === '/about')
                          : !isContactPage && activeSection === item.href.replace('#', '')

                        return (
                          <a
                            key={item.label}
                            href={!isLandingPage && item.href.startsWith('#') ? '/' + item.href : item.href}
                            onClick={(e) => {
                              handleNavClick(e, item.href)
                              setMobileMenuOpen(false)
                            }}
                            className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold min-h-[44px] transition-colors ${
                              isItemActive
                                ? 'bg-purple-50 text-[#5b2d6e] font-bold'
                                : 'text-gray-700 hover:text-[#5b2d6e] hover:bg-purple-50/60'
                            }`}
                          >
                            <span>{item.label}</span>
                            {item.badge && (
                              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                                {item.badge}
                              </span>
                            )}
                          </a>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {/* Sticky Mobile Consultation Button */}
          <div className="pt-3 mt-3 border-t border-gray-100 space-y-2">
            <Link
              to="/contact"
              onClick={() => {
                setMobileMenuOpen(false)
                trackEvent('click_cta', { location: 'mobile_nav', label: 'Mobile Nav Book Consultation' })
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-brand text-white text-xs font-semibold py-3 rounded-xl shadow-xs"
            >
              <Calendar size={14} />
              <span>Book 1-on-1 Consultation</span>
            </Link>
          </div>
        </div>
      )}
      <CalendarBookingModal
        isOpen={isNavCalendarOpen}
        onClose={() => setIsNavCalendarOpen(false)}
      />
    </header>
  )
}
