import { Link } from 'react-router'
import { Mail, MapPin, Shield, CheckCircle2, UserCheck, Activity } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'
import { getWhatsAppUrl, WHATSAPP_NUMBER, WHATSAPP_DISPLAY } from '@/lib/whatsapp'

const footerLinks = {
  Platform: [
    { label: 'Product Tour', href: '/#product-tour' },
    { label: 'Sandbox (Simulation)', href: '/sandbox' },
    { label: 'Zero-Egress Architecture', href: '/security' },
  ],
  Governance: [
    { label: 'Security & Trust Layer', href: '/security' },
    { label: 'Maturity & Risk Assessment', href: '/audit' },
    { label: 'Data Protection Agreement (DPA)', href: '/dpa' },
    { label: 'PDPA Privacy Policy', href: '/privacy' },
  ],
  Company: [
    { label: 'Who We Are', href: '/who-we-are' },
    { label: 'Case Archetypes', href: '/#case-studies' },
    { label: 'Pricing & Cohort', href: '/#pricing' },
    { label: 'Contact Advisory', href: '/contact' },
  ],
  Resources: [
    { label: 'Knowledge Center (11 Papers)', href: '/blog' },
    { label: 'ROI & Risk Estimator', href: '/#roi-calculator' },
    { label: 'Compare vs Legacy', href: '/#compare' },
    { label: 'Technical FAQ', href: '/#faq' },
    { label: 'Start 14-Day Pilot', href: '/#pilot' },
  ],
}

export default function Footer() {
  const defaultMessage = 'Hi KaoinAI team, I would like to enquire about your enterprise data infrastructure platform.'
  const whatsappUrl = getWhatsAppUrl(defaultMessage)

  return (
    <footer className="bg-card text-card-foreground border-t border-border/80 pt-16 pb-20 sm:pb-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-10 mb-12">
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <svg
                className="w-8 h-8 shrink-0"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="kaoinaiFooterLogo" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6d28d9" />
                    <stop offset="100%" stopColor="#4f46e5" />
                  </linearGradient>
                </defs>
                <rect x="2" y="2" width="32" height="32" rx="9" fill="url(#kaoinaiFooterLogo)" />
                <path d="M12 10V26M12 18L22 10M16 15L23 26" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-xl font-extrabold tracking-tight text-foreground">
                Kaoin<span className="text-purple-700 dark:text-purple-400">AI</span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm leading-relaxed max-w-sm text-muted-foreground">
              Autonomous AI Data Governance, Table-Bound DPIA &amp; RoPA, and Living DB Knowledgebase for enterprise databases under Singapore MAS TRM and PDPA obligations.
            </p>

            <div className="space-y-2.5 pt-2">
              {/* WhatsApp direct contact channel */}
              <div className="flex items-center gap-3 text-xs">
                <div className="w-5 h-5 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 fill-white" viewBox="0 0 24 24">
                    <path d="M12.031 2C6.494 2 2 6.494 2 12.031c0 1.996.586 3.86 1.602 5.438L2 22l4.695-1.574A9.99 9.99 0 0 0 12.031 22C17.568 22 22 17.506 22 12.031 22 6.494 17.568 2 12.031 2zm0 18.281c-1.742 0-3.375-.5-4.781-1.375l-.344-.219-3.234 1.078 1.094-3.156-.234-.375A8.253 8.253 0 0 1 3.75 12.031c0-4.562 3.719-8.281 8.281-8.281 4.562 0 8.281 3.719 8.281 8.281 0 4.563-3.719 8.281-8.281 8.281zm4.844-6.172c-.266-.14-1.578-.781-1.828-.875-.25-.094-.438-.14-.625.14-.188.281-.719.875-.875 1.062-.156.188-.328.203-.594.078-.266-.125-1.125-.406-2.14-1.312-.797-.703-1.328-1.578-1.484-1.844-.156-.266-.016-.406.125-.531.125-.125.266-.328.406-.484.14-.156.188-.266.281-.438.094-.172.047-.328-.031-.469-.078-.14-.625-1.516-.859-2.078-.234-.563-.469-.484-.641-.484h-.547c-.188 0-.484.078-.734.344-.25.266-.969.953-.969 2.328 0 1.375 1 2.703 1.141 2.891.14.188 1.969 3.016 4.781 4.219.672.297 1.188.469 1.609.609.672.219 1.281.188 1.766.109.547-.078 1.578-.641 1.812-1.266.234-.625.234-1.156.156-1.266-.078-.109-.266-.172-.531-.312z" />
                  </svg>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.currentTarget.href = getWhatsAppUrl(defaultMessage)
                    trackEvent('click_whatsapp', { number: WHATSAPP_NUMBER, location: 'footer_link' })
                  }}
                  className="text-emerald-600 hover:text-emerald-500 font-semibold transition-colors"
                >
                  WhatsApp: {WHATSAPP_DISPLAY} (Advisory Channel)
                </a>
              </div>

              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <Mail className="w-4 h-4 text-purple-500 shrink-0" />
                <a href="mailto:hello@kaoinai.com" className="hover:text-foreground transition-colors">
                  hello@kaoinai.com (Architecture &amp; Procurement)
                </a>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <UserCheck className="w-4 h-4 text-purple-600 shrink-0" />
                <span>
                  <strong className="text-foreground">Data Protection Officer (DPO):</strong>{' '}
                  <span className="font-medium">Ng Tat Keong</span>{' '}
                  (<a href="mailto:tk.ng@kaoinai.com" className="underline underline-offset-2 hover:text-foreground">tk.ng@kaoinai.com</a>)
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <MapPin className="w-4 h-4 text-purple-500 shrink-0" />
                <span>Singapore (Corporate HQ) • Kuala Lumpur (Engineering &amp; Operations)</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1 whitespace-nowrap text-amber-600 dark:text-amber-400">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> SOC 2 Type II Audit in Progress
              </span>
              <span className="flex items-center gap-1 whitespace-nowrap text-emerald-600 dark:text-emerald-400">
                <Shield className="w-3.5 h-3.5 shrink-0" /> MAS TRM &amp; PDPA Ready
              </span>
              <span className="flex items-center gap-1 whitespace-nowrap text-purple-600 dark:text-purple-400">
                <Activity className="w-3.5 h-3.5 shrink-0" /> All Systems Operational
              </span>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-foreground text-xs font-bold mb-4 tracking-wider uppercase font-mono">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((item, idx) => (
                  <li key={idx}>
                    {item.href.startsWith('/') && !item.href.startsWith('/#') ? (
                      <Link
                        to={item.href}
                        className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} KaoinAI Pte. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap gap-6 font-mono text-[11px]">
            <Link to="/contact" className="hover:text-foreground transition-colors">Contact Support</Link>
            <Link to="/privacy" className="hover:text-foreground transition-colors">PDPA Privacy Policy</Link>
            <Link to="/dpa" className="hover:text-foreground transition-colors font-medium text-foreground">PDPA Agreement (DPA)</Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <Link to="/security" className="hover:text-foreground transition-colors">Security Overview</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
