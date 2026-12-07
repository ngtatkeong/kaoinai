import { useState } from 'react'
import { Link } from 'react-router'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

const faqs = [
  {
    question: "I'm a CEO / Managing Director, not an IT person—how do I get my team started?",
    answer:
      'Book a 15-minute walkthrough with us or forward our Security & Architecture page (/security) to your IT lead. Setup uses read-only access inside your own servers and takes under 48 hours, with no ERP or POS migration needed.',
  },
  {
    question: 'What is KaoinAI and how is it different from expensive enterprise tools?',
    answer:
      'KaoinAI is an automated plain-English data dictionary and privacy shield built for medium-sized ASEAN businesses with 2,000+ tables. Unlike legacy enterprise tools ($30,000–$100,000+/yr and 3–9 months of consulting), KaoinAI deploys in under 48 hours and keeps your definitions and audit records updated automatically.',
  },
  {
    question: 'How does KaoinAI connect to our databases, and does our customer data stay safe?',
    answer:
      'KaoinAI connects via read-only credentials and reads only your table structure and column names—raw customer rows, phone numbers, and financial ledgers never leave your company servers. Connections use TLS 1.3 and AES-256 encryption.',
  },
  {
    question: 'Which ERPs, POS systems, and databases are supported?',
    answer:
      'KaoinAI works alongside PostgreSQL, MySQL, Microsoft SQL Server, Supabase, MongoDB, Snowflake, Google BigQuery, Amazon Redshift, Oracle NetSuite, SAP, Odoo-backed databases, and Salesforce, plus custom JDBC/ODBC connectors.',
  },
  {
    question: 'How does customer data hiding and regional privacy compliance work?',
    answer:
      'KaoinAI automatically scans column names to detect sensitive customer IDs, phone numbers, and payment fields, then masks them before reports or AI tools see them. Audit records align with Malaysia PDPA, Indonesia UU PDP, Thailand PDPA, Philippines DPA, Vietnam PDPD, and GDPR.',
  },
  {
    question: 'Do our finance or operations managers need SQL skills to use KaoinAI?',
    answer:
      'No. KaoinAI translates technical table and column names into a plain-English business dictionary so finance, sales, and operations teams can check agreed definitions without waiting on IT.',
  },
  {
    question: 'Is there a Free Pilot, and how does pricing work?',
    answer:
      'Yes—we offer a 14-day private pilot inside your own servers with no credit card required and zero data leaving your network. Paid plans start at USD $490/mo (billed annually), or you can apply for one of 3 Founding ASEAN Partner slots with onboarding fees waived.',
  },
]

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (index: number) => {
    const isOpening = openIndex !== index
    setOpenIndex(isOpening ? index : null)
    if (isOpening) {
      trackEvent('faq_toggle', {
        question: faqs[index].question,
        action: 'expand',
      })
    }
  }

  return (
    <section id="faq" className="relative overflow-hidden py-16 sm:py-24 bg-gradient-to-b from-background via-purple-50/40 to-background dark:via-purple-950/15 border-b border-border/60 scroll-mt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-700 dark:text-purple-400 text-xs font-semibold">
            <HelpCircle size={14} />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Plain-English answers on architecture, security, and pilot terms. For deeper compliance detail,{' '}
            <Link to="/security" className="underline text-purple-700 dark:text-purple-400">
              see security &amp; compliance detail
            </Link>
            .
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.question}
                className={`rounded-2xl liquid-glass transition-colors ${
                  isOpen ? 'ring-1 ring-purple-500/40' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-semibold text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-600 rounded-2xl cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base leading-snug">{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-muted-foreground transition-transform ${
                      isOpen ? 'rotate-180 text-purple-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/50 pt-3">
                    {index === 0 ? (
                      <>
                        Book a 15-minute walkthrough with us or forward our{' '}
                        <Link to="/security" className="underline text-purple-700 dark:text-purple-400 font-medium">
                          Security &amp; Architecture page
                        </Link>{' '}
                        to your IT lead. Setup uses read-only access inside your own servers and takes under 48 hours, with no ERP or POS migration needed.
                      </>
                    ) : (
                      faq.answer
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
