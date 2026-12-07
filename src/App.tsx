import { useEffect, lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router'
import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import ProblemSolution from './sections/ProblemSolution'
import ProductShowcase from './sections/ProductShowcase'
import InteractiveDemo from './sections/InteractiveDemo'
import SecurityTrust from './sections/SecurityTrust'
import CaseStudies from './sections/CaseStudies'
import Pricing from './sections/Pricing'
import FAQ from './sections/FAQ'
import CTA from './sections/CTA'
import Footer from './sections/Footer'
import Contact from './pages/Contact'
const AuditPage = lazy(() => import('./pages/Audit'))
import WhoAreWe from './pages/WhoAreWe'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import SecurityOverview from './pages/SecurityOverview'
import DataProtectionAgreement from './pages/DataProtectionAgreement'
import BlogIndex from './pages/BlogIndex'
import BlogPost from './pages/BlogPost'
import NotFound from './pages/NotFound'
import { blogPosts } from './data/blogPosts'
import WhatsAppButton from './components/WhatsAppButton'
import { ThemeProvider } from 'next-themes'

function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      return
    }

    const id = hash.replace('#', '')
    let attempts = 0
    let timer: ReturnType<typeof setTimeout> | null = null

    const tryScroll = () => {
      const el = document.getElementById(id)
      if (el) {
        const header = document.querySelector('header')
        const headerHeight = header ? header.getBoundingClientRect().height : 76
        const y = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 14
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' })
      } else if (attempts < 12) {
        attempts += 1
        timer = setTimeout(tryScroll, 60)
      }
    }

    timer = setTimeout(tryScroll, 50)
    return () => {
      if (timer) clearTimeout(timer)
    }
  }, [pathname, hash])

  return null
}

function RouteSeo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const cleanPath = pathname.replace(/\/+$/, '') || '/'
    const route = cleanPath === '/audit.html' ? '/audit' : cleanPath

    const staticMeta: Record<string, { title: string; desc: string; url: string }> = {
      '/': {
        title: 'KaoinAI — Plain-English Data Clarity & Privacy for ASEAN SMEs',
        desc: 'Stop waiting days for IT and stop arguing over conflicting company numbers. KaoinAI translates 2,000+ ERP, POS & CRM tables into plain English, hides sensitive customer details, and keeps audit records ready inside your own servers.',
        url: 'https://kaoinai.com/',
      },
      '/sandbox': {
        title: 'Interactive Simulation Sandbox — KaoinAI',
        desc: 'Client-side synthetic simulation demonstrating how KaoinAI indexes schemas, detects PII, and traces lineage without connecting to your database.',
        url: 'https://kaoinai.com/sandbox',
      },
      '/audit': {
        title: 'Free Data Governance Maturity & Risk Audit — KaoinAI',
        desc: 'Audit your data governance maturity and PDPA compliance risk in minutes. Instant score, prioritized remediation roadmap, and table-bound DPIA guidance — free.',
        url: 'https://kaoinai.com/audit',
      },
      '/contact': {
        title: 'Book a 15-Min CEO Walkthrough | Contact Us — KaoinAI',
        desc: 'Book a 1-on-1 Google Calendar walkthrough with our team. Unify conflicting reports across ERP, POS & CRM, protect customer data, and launch a 14-day private pilot.',
        url: 'https://kaoinai.com/contact',
      },
      '/privacy': {
        title: 'Privacy Policy & DPO — KaoinAI Data Protection Standards',
        desc: 'Read the KaoinAI Privacy Policy. Designated Singapore DPO Ng Tat Keong (tk.ng@kaoinai.com), zero raw data replication, Singapore PDPA & GDPR compliance guarantees.',
        url: 'https://kaoinai.com/privacy',
      },
      '/dpa': {
        title: 'Singapore PDPA Standard Data Protection Agreement (DPA) — KaoinAI',
        desc: 'Official Singapore PDPA Data Protection Agreement for enterprise customers. Section 4(2) data intermediary clauses, 10 statutory obligations, DPO Ng Tat Keong (tk.ng@kaoinai.com).',
        url: 'https://kaoinai.com/dpa',
      },
      '/pdpa-agreement': {
        title: 'Singapore PDPA Standard Data Protection Agreement (DPA) — KaoinAI',
        desc: 'Official Singapore PDPA Data Protection Agreement for enterprise customers. Section 4(2) data intermediary clauses, 10 statutory obligations, DPO Ng Tat Keong (tk.ng@kaoinai.com).',
        url: 'https://kaoinai.com/pdpa-agreement',
      },
      '/terms': {
        title: 'Terms of Service — KaoinAI Enterprise Agreement',
        desc: 'KaoinAI Terms of Service. Enterprise SaaS agreement, customer IP data ownership, 99.9% uptime SLA commitments, and Singapore commercial law governance.',
        url: 'https://kaoinai.com/terms',
      },
      '/security': {
        title: 'Security & Trust Architecture Whitepaper — KaoinAI',
        desc: 'Enterprise security architecture at KaoinAI. Read-only metadata mesh, TLS 1.3, AES-256 encryption, SOC 2 Type II, ISO 27001, and MAS TRM cyber hygiene standards.',
        url: 'https://kaoinai.com/security',
      },
      '/who-we-are': {
        title: 'Who We Are — Founder & Advisory Board | KaoinAI',
        desc: 'KaoinAI Pte. Ltd. (UEN 202637446N), incorporated in Singapore in 2026, with engineering operations in Kuala Lumpur. Meet Founder & CTO Tat Keong Ng and our Advisory Board.',
        url: 'https://kaoinai.com/who-we-are',
      },
      '/about': {
        title: 'Who We Are — Executive Leadership & Board of Governance | KaoinAI',
        desc: 'Meet the KaoinAI leadership team: CEO Yip Foo Kiong (ex-Leadtechgroup China), Founder & CTO Ng Tat Keong (ex-GXS Bank, NUS), COO Tony Boyle (ex-Oracle MDM Director), and HR Head Dr Lena Goh (ex-BioSensory, NUS PhD).',
        url: 'https://kaoinai.com/about',
      },
      '/blog': {
        title: 'Engineering & Compliance Blog — KaoinAI',
        desc: 'Technical insights on Singapore PDPA, table-bound DPIAs, MAS TRM cyber hygiene, column-level data lineage, and eliminating LLM hallucinations in enterprise data.',
        url: 'https://kaoinai.com/blog',
      },
    }

    let r = staticMeta[route]
    let isBlogArticle = false
    let currentPost = undefined

    // Handle dynamic blog post routes: /blog/:slug
    if (!r && route.startsWith('/blog/')) {
      const slug = route.replace('/blog/', '')
      const post = blogPosts.find((p) => p.slug === slug)
      if (post) {
        isBlogArticle = true
        currentPost = post
        r = {
          title: `${post.title} — KaoinAI Blog`,
          desc: post.description,
          url: `https://kaoinai.com/blog/${post.slug}`,
        }
      }
    }

    const isNotFound = !r
    if (!r) {
      r = {
        title: 'Page Not Found — KaoinAI',
        desc: 'The page you are looking for does not exist or has been relocated.',
        url: `https://kaoinai.com${pathname}`,
      }
    }

    document.title = r.title

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector)
      if (el) {
        el.setAttribute(attr, value)
      } else {
        el = document.createElement('meta')
        const parts = selector.replace('meta[', '').replace(']', '').split('=')
        if (parts.length === 2) {
          el.setAttribute(parts[0], parts[1].replace(/["']/g, ''))
          el.setAttribute(attr, value)
        }
      }
    }

    setMeta('meta[name="robots"]', 'content', isNotFound ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1')
    setMeta('meta[name="description"]', 'content', r.desc)
    setMeta('meta[name="title"]', 'content', r.title)
    setMeta('meta[property="og:title"]', 'content', r.title)
    setMeta('meta[property="og:description"]', 'content', r.desc)
    setMeta('meta[property="og:url"]', 'content', r.url)
    setMeta('meta[property="og:type"]', 'content', isBlogArticle ? 'article' : 'website')
    setMeta('meta[name="twitter:title"]', 'content', r.title)
    setMeta('meta[name="twitter:description"]', 'content', r.desc)
    setMeta('meta[name="twitter:url"]', 'content', r.url)

    if (isBlogArticle && currentPost) {
      setMeta('meta[property="article:author"]', 'content', currentPost.author.name)
      setMeta('meta[property="article:section"]', 'content', currentPost.category)
    }

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = r.url
  }, [pathname])

  return null
}

function Home() {
  return (
    <main>
      <Hero />
      <ProblemSolution />
      <ProductShowcase />
      <SecurityTrust />
      <CaseStudies />
      <Pricing />
      <FAQ />
      <CTA />
    </main>
  )
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <div className="min-h-screen bg-background text-foreground selection:bg-purple-500/20 selection:text-purple-700 dark:selection:text-purple-300 flex flex-col justify-between overflow-x-hidden relative transition-colors duration-150">
        <ScrollToHash />
      <RouteSeo />
      <Navigation />
      <div className="flex-grow relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<Navigate to="/#pricing" replace />} />
          <Route path="/sandbox" element={<div className="pt-16"><InteractiveDemo /></div>} />
          <Route path="/audit" element={<Suspense fallback={<div className="min-h-screen" />}><AuditPage /></Suspense>} />
          <Route path="/audit.html" element={<Suspense fallback={<div className="min-h-screen" />}><AuditPage /></Suspense>} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/who-we-are" element={<WhoAreWe />} />
          <Route path="/who-are-we" element={<Navigate to="/who-we-are" replace />} />
          <Route path="/about" element={<WhoAreWe />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/dpa" element={<DataProtectionAgreement />} />
          <Route path="/pdpa-agreement" element={<DataProtectionAgreement />} />
          <Route path="/terms" element={<TermsOfService />} />
          <Route path="/security" element={<SecurityOverview />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <div className="relative z-10">
        <Footer />
      </div>
      <WhatsAppButton />
      </div>
    </ThemeProvider>
  )
}
