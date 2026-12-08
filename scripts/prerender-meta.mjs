import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const distDir = path.join(root, 'dist')
const templatePath = path.join(distDir, 'index.html')

if (!fs.existsSync(templatePath)) {
  throw new Error(`Missing built index.html at ${templatePath}`)
}

const templateHtml = fs.readFileSync(templatePath, 'utf8')

function escapeHtmlAttr(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function escapeHtmlText(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function extractBlogPosts() {
  const blogFile = fs.readFileSync(path.join(root, 'src', 'data', 'blogPosts.ts'), 'utf8')
  const posts = []
  const blockRegex = /slug:\s*'([^']+)'[\s\S]*?title:\s*'((?:\\'|[^'])+)'[\s\S]*?description:\s*'((?:\\'|[^'])+)'/g
  let match
  while ((match = blockRegex.exec(blogFile)) !== null) {
    posts.push({
      route: `/blog/${match[1]}`,
      title: `${match[2].replace(/\\'/g, "'")} — KaoinAI Blog`,
      desc: match[3].replace(/\\'/g, "'"),
      url: `https://kaoinai.com/blog/${match[1]}`,
      ogType: 'article',
    })
  }
  return posts
}

const staticRoutes = [
  {
    route: '/sandbox',
    title: 'Interactive Simulation Sandbox — KaoinAI',
    desc: 'Client-side synthetic simulation demonstrating how KaoinAI indexes schemas, detects PII, and traces lineage without connecting to your database.',
    url: 'https://kaoinai.com/sandbox',
  },
  {
    route: '/audit',
    title: 'Free Data Governance Maturity & Risk Audit — KaoinAI',
    desc: 'Audit your data governance maturity and PDPA compliance risk in minutes. Instant score, prioritized remediation roadmap, and table-bound DPIA guidance — free.',
    url: 'https://kaoinai.com/audit',
  },
  {
    route: '/contact',
    title: 'Book a 1-on-1 Architecture Review | Contact Us — KaoinAI',
    desc: 'Book a 1-on-1 Google Calendar walkthrough with Tat Keong Ng, Principal Solutions Architect. Unify conflicting reports across ERP, POS & CRM and launch a 14-day private pilot.',
    url: 'https://kaoinai.com/contact',
  },
  {
    route: '/who-we-are',
    title: 'Who We Are — Founder & Advisory Board | KaoinAI',
    desc: 'KaoinAI Pte. Ltd. (UEN 202637446N), incorporated in Singapore in 2026, with engineering operations in Kuala Lumpur. Meet Founder & CTO Tat Keong Ng and our Advisory Board.',
    url: 'https://kaoinai.com/who-we-are',
  },
  {
    route: '/security',
    title: 'Security & Trust Architecture Whitepaper — KaoinAI',
    desc: 'Enterprise security architecture at KaoinAI. Read-only metadata mesh, TLS 1.3, AES-256 encryption, SOC 2 Type II, ISO 27001, and MAS TRM cyber hygiene standards.',
    url: 'https://kaoinai.com/security',
  },
  {
    route: '/dpa',
    title: 'Singapore PDPA Standard Data Protection Agreement (DPA) — KaoinAI',
    desc: 'Official Singapore PDPA Data Protection Agreement for enterprise customers. Section 4(2) data intermediary clauses, 10 statutory obligations, DPO Ng Tat Keong (tk.ng@kaoinai.com).',
    url: 'https://kaoinai.com/dpa',
  },
  {
    route: '/privacy',
    title: 'Privacy Policy & DPO — KaoinAI Data Protection Standards',
    desc: 'Read the KaoinAI Privacy Policy. Designated Singapore DPO Ng Tat Keong (tk.ng@kaoinai.com), zero raw data replication, Singapore PDPA & GDPR compliance guarantees.',
    url: 'https://kaoinai.com/privacy',
  },
  {
    route: '/terms',
    title: 'Terms of Service — KaoinAI Enterprise Agreement',
    desc: 'KaoinAI Terms of Service. Enterprise SaaS agreement, customer IP data ownership, 99.9% uptime SLA commitments, and Singapore commercial law governance.',
    url: 'https://kaoinai.com/terms',
  },
  {
    route: '/blog',
    title: 'Engineering & Compliance Blog — KaoinAI',
    desc: 'Technical insights on Singapore PDPA, table-bound DPIAs, MAS TRM cyber hygiene, column-level data lineage, and eliminating LLM hallucinations in enterprise data.',
    url: 'https://kaoinai.com/blog',
  },
]

const allRoutes = [...staticRoutes, ...extractBlogPosts()]

for (const meta of allRoutes) {
  let html = templateHtml
  const titleText = escapeHtmlText(meta.title)
  const titleAttr = escapeHtmlAttr(meta.title)
  const descAttr = escapeHtmlAttr(meta.desc)
  const urlAttr = escapeHtmlAttr(meta.url)
  const ogType = meta.ogType || 'website'

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${titleText}</title>`)
  html = html.replace(/<meta name="title" content="[^"]*"\s*\/>/, `<meta name="title" content="${titleAttr}" />`)
  html = html.replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${descAttr}" />`)
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${urlAttr}" />`)
  html = html.replace(/<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="${ogType}" />`)
  html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${urlAttr}" />`)
  html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${titleAttr}" />`)
  html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${descAttr}" />`)
  html = html.replace(/<meta name="twitter:url" content="[^"]*"\s*\/>/, `<meta name="twitter:url" content="${urlAttr}" />`)
  html = html.replace(/<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${titleAttr}" />`)
  html = html.replace(/<meta name="twitter:description" content="[^"]*"\s*\/>/, `<meta name="twitter:description" content="${descAttr}" />`)

  const relPath = meta.route.replace(/^\//, '')
  const outPath = path.join(distDir, `${relPath}.html`)
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, html, 'utf8')
}

console.log(`Prerendered SEO metadata for ${allRoutes.length} routes.`)
