import { useState, useEffect, useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { Menu, X, Calendar } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import { getWhatsAppUrl, WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '@/lib/whatsapp'
import ThemeToggle from '@/components/ThemeToggle'
import CalendarBookingModal from '@/components/CalendarBookingModal'

const NAV_LINKS = [
  { label: 'Tour', href: '#product-tour', isRoute: false },
  { label: 'Sandbox', href: '/sandbox', isRoute: true },
  { label: 'Security', href: '/security', isRoute: true },
  { label: 'Pricing', href: '#pricing', isRoute: false },
  { label: 'Resources', href: '/blog', isRoute: true },
]

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isNavCalendarOpen, setIsNavCalendarOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('')
  const location = useLocation()
  const navigate = useNavigate()

  const isLandingPage = location.pathname === '/'
  const whatsappUrl = getWhatsAppUrl()

  useEffect(() => {
    if (location.pathname !== '/') {
      return
    }

    let ticking = false
    const updateScroll = () => {
      const scrollY = window.scrollY
      if (scrollY < 200 && !location.hash) {
        setActiveSection('')
        ticking = false
        return
      }
      const header = document.querySelector('header')
      const navHeight = header ? header.clientHeight : 80
      const sectionIds = ['product-tour', 'security', 'case-studies', 'pricing', 'faq', 'pilot']
      let current = ''
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i])
        if (el && scrollY >= el.offsetTop - navHeight - 60) {
          current = sectionIds[i]
          break
        }
      }
      if (current || !location.hash) {
        setActiveSection(current)
      } else {
        setActiveSection(location.hash.replace('#', ''))
      }
      ticking = false
    }

    const handleScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateScroll)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    const timer = setTimeout(updateScroll, 150)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(timer)
    }
  }, [location.pathname, location.hash])

  const scrollToAnchor = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) {
      const header = document.querySelector('header')
      const headerHeight = header ? header.getBoundingClientRect().height : 76
      const y = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 12
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
    }
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, isRoute: boolean) => {
    e.preventDefault()
    setMobileMenuOpen(false)
    if (isRoute) {
      navigate(href)
      return
    }
    const id = href.replace('#', '')
    if (!isLandingPage) {
      navigate('/' + href)
    } else {
      scrollToAnchor(id)
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 liquid-glass-bar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-3.5">
        <div className="flex items-center justify-between gap-4">
          {/* Logo (Transparent SVG, Light/Dark Adaptive) */}
          <Link
            to="/"
            onClick={() => {
              setMobileMenuOpen(false)
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-lg shrink-0"
            aria-label="KaoinAI Home"
          >
            <svg
              className="w-8 h-8 shrink-0"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="kaoinaiNavLogo" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#6d28d9" />
                  <stop offset="100%" stopColor="#4f46e5" />
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="32" height="32" rx="9" fill="url(#kaoinaiNavLogo)" />
              <path d="M12 10V26M12 18L22 10M16 15L23 26" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-950 dark:text-white">
              Kaoin<span className="text-purple-700 dark:text-purple-400">AI</span>
            </span>
          </Link>

          {/* Direct Flat Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => {
              const effectiveSection = activeSection || location.hash.replace('#', '')
              const active = item.isRoute
                ? location.pathname === item.href
                : isLandingPage && effectiveSection === item.href.replace('#', '')

              return (
                <a
                  key={item.label}
                  href={!isLandingPage && !item.isRoute ? '/' + item.href : item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.isRoute)}
                  className={`text-sm font-semibold tracking-wide transition-all cursor-pointer px-3 py-1.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 ${
                    active
                      ? 'text-purple-700 dark:text-purple-300 font-bold bg-purple-100/80 dark:bg-purple-900/40 border border-purple-200 dark:border-purple-700'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/70'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
            <ThemeToggle />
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
              <span className="hidden xl:inline">WhatsApp: {WHATSAPP_DISPLAY}</span>
            </a>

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

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-muted hover:bg-muted/80 text-foreground border border-border transition-colors"
              aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Simple Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background px-4 py-3 shadow-xl space-y-1">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={!isLandingPage && !item.isRoute ? '/' + item.href : item.href}
              onClick={(e) => handleNavClick(e, item.href, item.isRoute)}
              className="flex items-center px-3 py-3 rounded-xl text-sm font-semibold text-foreground hover:bg-muted/70 min-h-[44px]"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-border">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false)
                setIsNavCalendarOpen(true)
              }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-brand text-white text-xs font-semibold py-3 rounded-xl shadow-xs"
            >
              <Calendar size={14} />
              <span>Book Consultation</span>
            </button>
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
