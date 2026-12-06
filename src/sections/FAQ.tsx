import { useState } from 'react'
import { Link } from 'react-router'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { trackEvent } from '@/lib/analytics'

const faqs = [
  {
    question: 'What is KaoinAI and how is it different from legacy tools?',
    answer:
      'KaoinAI is an AI-enhanced data catalog, living knowledgebase, and governance platform for enterprise and growing-business databases. Unlike legacy tools ($30,000–$100,000+/yr licensing and 3–9 months onboarding), KaoinAI deploys in your VPC in up to 48 hours and binds DPIAs directly to physical tables.',
  },
  {
    question: 'How does KaoinAI connect to our databases, and is our data secure?',
    answer:
      'KaoinAI connects via read-only credentials and operates exclusively on schema metadata and AST syntax trees—raw customer rows never leave your VPC. Connections use TLS 1.3 and AES-256-GCM, built according to SOC 2 Type II and ISO 27001 security standards.',
  },
  {
    question: 'Which databases, data warehouses, and ERPs are supported?',
    answer:
      'KaoinAI provides connectors for PostgreSQL, MySQL, Microsoft SQL Server, Supabase, MongoDB, Snowflake, Google BigQuery, Amazon Redshift, Databricks, Oracle NetSuite, SAP S/4HANA, and Salesforce CRM, plus custom JDBC/ODBC connectors.',
  },
  {
    question: 'How does the PII Detection and compliance workflow work?',
    answer:
      'KaoinAI scans column names and metadata patterns to detect sensitive identifiers such as Singapore NRIC/FIN, payment data, and health records, then applies dynamic SHA-256 masking. Workflows map to Singapore PDPA, MAS TRM, Malaysia PDPA, Indonesia UU PDP, and GDPR.',
  },
  {
    question: 'How does KaoinAI tie DPIA and Data Inventory (RoPA) directly to database tables?',
    answer:
      'Instead of static spreadsheets, KaoinAI binds Data Protection Impact Assessments (DPIA) and living Records of Processing Activities (RoPA) to physical tables and columns. When a migration adds or changes a sensitive column, KaoinAI flags DPIA drift automatically.',
  },
  {
    question: 'Do we need data engineers or SQL experts to use KaoinAI?',
    answer:
      'No. KaoinAI provides an AI-enhanced data catalog, plain-English business glossaries, and automated lineage graphs so compliance officers, DPOs, and analysts can govern schemas without writing SQL.',
  },
  {
    question: 'Is there a Free Trial, and does it apply to both Cloud and On-Premises?',
    answer:
      '14-day pilot: on-premises / private VPC only, no credit card, zero data egress. Managed Cloud: a paid plan, or $0 as a founding customer. You can also explore the ungated product tour and synthetic simulation on this page before deploying.',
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
                    {faq.answer}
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
