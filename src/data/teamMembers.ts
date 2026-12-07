export interface CareerHighlight {
  period: string
  role: string
  company: string
  location?: string
  description: string
}

export interface LeadershipJD {
  tagline: string
  mission: string
  mandate: string[]
  responsibilities: string[]
  keyFocusAreas: string[]
  leadershipPhilosophy: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  chineseName?: string
  titleShort: string
  category: 'executive' | 'founder' | 'operations' | 'people'
  image: string
  avatarBadge: string
  priorExperienceBadge: string
  previousHistorySnippet: string
  careerHighlights: CareerHighlight[]
  jd: LeadershipJD
  skills: string[]
  publicRecordLinks?: {
    label: string
    url?: string
    note?: string
  }[]
}

export const leadershipTeam: TeamMember[] = [
  {
    id: 'yip-foo-kiong',
    name: 'Yip Foo Kiong',
    chineseName: '叶富强',
    role: 'Strategic & Systems Integration Advisor (Advisory Board)',
    titleShort: 'Strategic Advisor',
    category: 'executive',
    image: '/team/yip-foo-kiong-v2.jpg',
    avatarBadge: 'Advisory Board • Strategy',
    priorExperienceBadge: 'Director, Lead Technologies Group (China & Singapore)',
    previousHistorySnippet:
      'Seasoned enterprise technology veteran with over 25 years leading cross-border mission-critical systems integration and digital engineering across Greater China, Singapore, and Southeast Asia. Serves as Director & Legal Representative at Shanghai Lead Technologies Group Co., Ltd. (上海领跃信息技术有限公司) and corporate leader for Lead Tech Group International (Singapore & Hong Kong), executing digital infrastructure, smart facilities, and mission-critical network deployments. Advises KaoinAI Pte. Ltd. on enterprise systems integration, ASEAN & Greater China go-to-market, and scaling the startup.',
    careerHighlights: [
      {
        period: '1998 — Present',
        role: 'Director & Legal Representative',
        company: 'Lead Technologies Group (Shanghai, Singapore, Hong Kong)',
        location: 'Shanghai / Singapore',
        description:
          'Spearheaded enterprise-grade low-current systems integration, IT infrastructure architectures, and multi-region commercial deployments serving Fortune 500 multinationals.',
      },
      {
        period: '2026 — Present (Platform R&D initiated 2024)',
        role: 'Advisory Board Member — Corporate Strategy & Go-To-Market',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore & ASEAN',
        description:
          'Advises KaoinAI Pte. Ltd. on startup commercialization, regional partner alliances, and cross-border enterprise deployment strategy.',
      },
    ],
    jd: {
      tagline: 'Advising KaoinAI Pte. Ltd. on Regional Go-To-Market & Startup Scaling',
      mission:
        'To guide KaoinAI Pte. Ltd. from early startup traction to regional ASEAN adoption—helping the founding team turn fragmented company databases into trusted, plain-English clarity for growing businesses.',
      mandate: [
        'Startup Commercialization & ASEAN Go-To-Market Advice',
        'Cross-Border Systems Integration Partner Introductions',
        'Enterprise & Mid-Market Deal Structuring Guidance',
        'Strategic Governance & Regional Expansion Mentorship',
      ],
      responsibilities: [
        'Advises KaoinAI Pte. Ltd. on regional go-to-market strategy across ASEAN and Greater China.',
        'Guides the founder on building distribution alliances with cloud vendors and regional systems integrators.',
        'Reviews cross-border corporate governance and commercial milestones as the startup scales.',
        'Mentors the team on turning technical capabilities into clear business ROI for SME leaders.',
      ],
      keyFocusAreas: [
        'Enterprise Go-To-Market',
        'Cross-Border Corporate Governance',
        'Strategic Ecosystem Partnerships',
        'High-Velocity Product Monetization',
      ],
      leadershipPhilosophy:
        '“Enterprise digital transformation is not about buying more AI models; it is about establishing unshakeable operational trust in the data foundation beneath them. When your schemas are transparent and audited, AI ceases to be a liability and becomes an unstoppable multiplier.”',
    },
    skills: [
      'Enterprise SaaS Strategy',
      'Cross-Border Governance',
      'Systems Integration',
      'Fortune 500 Commercialization',
      'Strategic M&A & Partnerships',
    ],
    publicRecordLinks: [
      {
        label: 'Lead Tech Group International (Singapore & China)',
        note: 'Director & Legal Representative / Enterprise Systems Integration',
      },
      {
        label: 'Corporate Registry (ACRA Singapore & Shanghai AMR)',
        note: 'Verified corporate executive leadership records',
      },
    ],
  },
  {
    id: 'ng-tat-keong',
    name: 'Ng Tat Keong',
    role: 'Founder & Chief Technology Officer (CTO)',
    titleShort: 'Founder & CTO',
    category: 'founder',
    image: '/team/ng-tat-keong-v2.jpg',
    avatarBadge: 'Founder & Chief Architect',
    priorExperienceBadge: 'Ex-GXS Bank (Data Governance) • NUS Alumnus',
    previousHistorySnippet:
      'Computer scientist and deep-tech system architect with over 3 decades of database internals, financial regulatory engineering, and distributed systems experience. Graduated from the National University of Singapore (NUS) with a B.Sc. in Computer Science in 1989. Previously steered data governance and compliance pipelines at GXS Bank (Singapore’s premier digital bank backed by Grab and Singtel). Serves as KaoinAI’s statutory Singapore Data Protection Officer (DPO) and principal designer of its zero-raw-data-egress metadata mesh.',
    careerHighlights: [
      {
        period: '2021 — 2024',
        role: 'Data Governance Lead',
        company: 'GXS Bank (Singapore Digital Bank)',
        location: 'Singapore',
        description:
          'Engineered financial-grade data governance topologies, automated data lineage frameworks, and statutory MAS TRM cyber-hygiene compliance systems.',
      },
      {
        period: '1989 — 2021',
        role: 'Enterprise Database & Systems Architect',
        company: 'Global Technology & Engineering Firms',
        location: 'Singapore / APAC',
        description:
          'Architected mission-critical relational database kernels, high-concurrency transactional architectures, and multi-tier data integration engines.',
      },
      {
        period: '2026 — Present (Platform R&D initiated 2024)',
        role: 'Founder & Chief Technology Officer',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore',
        description:
          'Pioneered the zero-egress AST schema parser, LLM semantic metadata synthesis engine, and living database catalog platform.',
      },
    ],
    jd: {
      tagline: 'Building the Zero-Raw-Data-Egress Intelligence Mesh for Modern Data Stacks',
      mission:
        'To pioneer a provably secure, zero-raw-data-egress metadata operating system that inspects database architecture at the AST and DDL level, rendering AI data governance mathematically transparent, automated, and tamper-evident.',
      mandate: [
        'Core Engine Architecture & Zero-Egress Compiler Design',
        'Continuous Schema-Drift Detection & Lineage Synthesis Algorithms',
        'Statutory Data Protection Office (DPO) & Regulatory Privacy Safeguards',
        'Multi-Database Engine Connectors (Postgres, Oracle, MySQL, SQL Server, Snowflake)',
      ],
      responsibilities: [
        'Leads all research and development for KaoinAI’s proprietary metadata engine, AST query parsers, and automated semantic graph generators.',
        'Enforces rigorous cryptographic and air-gapped standards that guarantee client operational data never leaves their self-hosted or cloud database boundaries.',
        'Serves as statutory Singapore Data Protection Officer (DPO), managing PDPA, MAS Cyber Hygiene, and Cross-Border Transfer compliance.',
        'Authors deep-dive technical engineering papers, whitepapers, and verifiable benchmarks on autonomous agent schema discovery.',
      ],
      keyFocusAreas: [
        'Zero-Egress Architectural Privacy',
        'Automated Schema Drift Algorithms',
        'Distributed Lineage Graph Synthesis',
        'Database Kernel Internals & AST Parsing',
      ],
      leadershipPhilosophy:
        '“Data governance cannot be a manual retrospective chore or an endless spreadsheet. If your metadata architecture requires human documentation to stay updated, it is already obsolete. Real governance is automated, mathematical, and baked directly into runtime database reality.”',
    },
    skills: [
      'Database Kernel Internals',
      'AST Query Parsing',
      'Zero-Egress Privacy Topologies',
      'MAS TRM & PDPA Compliance',
      'Distributed Systems Architecture',
    ],
    publicRecordLinks: [
      {
        label: 'Statutory Data Protection Officer Registry',
        note: 'Listed Singapore Corporate DPO (tk.ng@kaoinai.com)',
      },
      {
        label: 'National University of Singapore (NUS)',
        note: 'Class of 1989, B.Sc. in Computer Science',
      },
      {
        label: 'GXS Bank Singapore',
        note: 'Enterprise Data Governance & Regulatory Engineering Alumnus',
      },
    ],
  },
  {
    id: 'tony-boyle',
    name: 'Tony Boyle',
    role: 'Master Data & Product Delivery Advisor (Advisory Board)',
    titleShort: 'MDM & Product Advisor',
    category: 'operations',
    image: '/team/tony-boyle-v2.jpg',
    avatarBadge: 'Advisory Board • MDM',
    priorExperienceBadge: 'Former Director of MDM, Oracle Asia Pacific',
    previousHistorySnippet:
      'Distinguished enterprise master data management pioneer with extensive executive leadership across Asia-Pacific and EMEA. Previously served as Director of Master Data Management (MDM) for Oracle Asia Pacific, championing enterprise customer hubs, Siebel Universal Customer Master architectures, and cross-enterprise data consolidation. Renowned keynote presenter and author of landmark technical frameworks including "Next Generation Master Data Management" and "Achieving a Single View of Customer". Advises KaoinAI Pte. Ltd. on product positioning, plain-English customer value, and MDM architecture as the startup grows.',
    careerHighlights: [
      {
        period: 'Oracle Asia Pacific',
        role: 'Director of Master Data Management (MDM)',
        company: 'Oracle Corporation',
        location: 'Sydney, Australia / APAC',
        description:
          'Directed regional master data management advisory, enterprise data architecture strategy, and Tier-1 customer master implementations across Asia-Pacific banking and telecom giants.',
      },
      {
        period: 'Industry Conferences & Thought Leadership',
        role: 'Keynote Speaker & Author',
        company: 'AUSOUG InSync Conferences & Enterprise Forums',
        location: 'APAC / Australia',
        description:
          'Authored and presented landmark industry frameworks: "Next Generation MDM" and "Achieving a Single View of Customer with Siebel Universal Customer Master".',
      },
      {
        period: '2026 — Present (Platform R&D initiated 2024)',
        role: 'Advisory Board Member — Master Data & Product Positioning',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore & APAC',
        description:
          'Advises KaoinAI Pte. Ltd. on customer-first product messaging, onboarding playbooks, and battle-tested MDM methodologies.',
      },
    ],
    jd: {
      tagline: 'Advising KaoinAI Pte. Ltd. on Clear Customer Value & Practical Data Delivery',
      mission:
        'To help KaoinAI Pte. Ltd. translate decades of enterprise Master Data Management lessons into simple, practical workflows that growing businesses can adopt in days.',
      mandate: [
        'Product Positioning & Plain-English Messaging Guidance',
        'Master Data Management (MDM) & Single-Customer-View Advice',
        'Rapid Pilot Onboarding & Customer Success Playbooks',
        'Channel & Delivery Partner Readiness Mentorship',
      ],
      responsibilities: [
        'Advises KaoinAI Pte. Ltd. on sharpening its value proposition so business leaders immediately understand the problem and benefit.',
        'Shares Oracle MDM best practices to guide KaoinAI’s automated entity-resolution and customer-record matching design.',
        'Reviews pilot onboarding flows to remove friction for first-time SME and mid-market customers.',
        'Mentors the startup on repeatable customer delivery and proof-of-value milestones.',
      ],
      keyFocusAreas: [
        'Tier-1 Enterprise Operational Rigor',
        'Master Data Management (MDM) Topology',
        'White-Glove Customer Onboarding',
        'SI Enablement & Global SLAs',
      ],
      leadershipPhilosophy:
        '“The single biggest failure mode in enterprise data programs is complexity. After decades in master data management, one lesson stands above all: the winning architecture is the one that removes friction for the operational user while maintaining absolute integrity at the core.”',
    },
    skills: [
      'Enterprise Master Data Management',
      'Oracle Enterprise Hubs',
      'Siebel Universal Customer Master',
      'Mission-Critical Delivery SLAs',
      'Global Operational Leadership',
    ],
    publicRecordLinks: [
      {
        label: 'Oracle Master Data Management (MDM)',
        note: 'Director, Oracle Asia Pacific Division',
      },
      {
        label: 'AUSOUG InSync Conference Presentations',
        note: 'Author: Next Generation MDM & Achieving Single Customer View',
      },
    ],
  },
  {
    id: 'dennis-ng',
    name: 'Dennis Ng Teck Yow',
    chineseName: '黄德耀',
    role: 'Corporate Finance & Growth Advisor (Advisory Board)',
    titleShort: 'Finance & Growth Advisor',
    category: 'executive',
    image: '/team/dennis-ng-v2.jpg',
    avatarBadge: 'Advisory Board • Finance',
    priorExperienceBadge: 'Former Regional Controller & CFO, Gamuda (Middle East & Vietnam)',
    previousHistorySnippet:
      'Distinguished international corporate finance and infrastructure veteran with over 26 years leading multi-billion-dollar fiscal operations, cross-border treasury, and multinational expansions across Southeast Asia and the Middle East. Over his 26-year tenure with Malaysian infrastructure titan Gamuda Berhad, Dennis served as Regional Financial Controller overseeing operations across the Middle East (Qatar, Bahrain), India, and Vietnam, and later as CFO and CEO of Gamuda Land Vietnam, followed by CEO of Novaland Group (Vietnam) and corporate leader at Tropicana Corporation Berhad. Advises KaoinAI Pte. Ltd. on startup capital strategy, SaaS unit economics, and disciplined ASEAN expansion.',
    careerHighlights: [
      {
        period: '1997 — 2011',
        role: 'Regional Financial Controller (Middle East, India & Vietnam)',
        company: 'Gamuda Berhad',
        location: 'Middle East (Qatar, Bahrain) / Vietnam',
        description:
          'Spearheaded multi-country financial controlling, international project financing, cross-border treasury management, and capital governance for major infrastructure megaprojects.',
      },
      {
        period: '2012 — 2023',
        role: 'Chief Financial Officer (CFO) & Chief Executive Officer (CEO)',
        company: 'Gamuda Land Vietnam',
        location: 'Hanoi & Ho Chi Minh City, Vietnam',
        description:
          'Served as CFO (2012–2015) and subsequently General Director / CEO, orchestrating multi-billion-dollar urban development capitalization, joint ventures, and institutional debt structuring.',
      },
      {
        period: '2023 — 2024',
        role: 'Chief Executive Officer (CEO)',
        company: 'Novaland Group / Tropicana Corp',
        location: 'Vietnam & Malaysia',
        description:
          'Directed enterprise-wide financial restructuring, institutional investor relations, and capital reallocation for Vietnam’s flagship listed developer.',
      },
      {
        period: '2026 — Present (Platform R&D initiated 2024)',
        role: 'Advisory Board Member — Corporate Finance & Regional Growth',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore & ASEAN',
        description:
          'Advises KaoinAI Pte. Ltd. on startup financial discipline, SaaS pricing & unit economics, investor readiness, and ASEAN market expansion.',
      },
    ],
    jd: {
      tagline: 'Advising KaoinAI Pte. Ltd. on Capital Strategy, Unit Economics & Startup Growth',
      mission:
        'To help KaoinAI Pte. Ltd. build strong startup financial discipline, sustainable SaaS unit economics, and investor readiness as it expands across ASEAN.',
      mandate: [
        'Startup Fundraising & Investor Readiness Guidance',
        'Cross-Border Fiscal & Pricing Strategy Advice (Singapore & ASEAN)',
        'SaaS Unit Economics & Commercial Contract Structuring',
        'Regional Expansion & Strategic Partnership Mentorship',
      ],
      responsibilities: [
        'Advises KaoinAI Pte. Ltd. on pricing tiers, pilot-to-paid conversion economics, and cash runway discipline.',
        'Guides the founder on structuring cross-border contracts and multi-currency billing across ASEAN markets.',
        'Reviews investor materials, financial projections, and strategic fundraising milestones.',
        'Mentors the leadership on scaling from early founding partners into a sustainable regional software business.',
      ],
      keyFocusAreas: [
        'Institutional Capital Allocation',
        'Cross-Border Fiscal Architecture',
        'SaaS Financial Engineering',
        'Multi-Region Treasury & M&A',
      ],
      leadershipPhilosophy:
        '“Enduring technological disruption requires unshakeable financial architecture. When engineering brilliance is backed by institutional fiscal discipline, sound unit economics, and strategic capital allocation, a deep-tech company transforms from a promising startup into a generational global enterprise.”',
    },
    skills: [
      'Institutional Capital Allocation',
      'Cross-Border Fiscal Governance',
      'SaaS Financial Engineering',
      'International Project Financing',
      'Mergers & Acquisitions (M&A)',
    ],
    publicRecordLinks: [
      {
        label: 'Gamuda Berhad & Gamuda Land Vietnam',
        note: 'Former Regional Financial Controller (Middle East & Vietnam), CFO & CEO',
      },
      {
        label: 'Novaland Group & Tropicana Corporation',
        note: 'Chief Executive Officer & Corporate Board Alumnus',
      },
    ],
  },
  {
    id: 'eric-qian',
    name: 'Eric Qian',
    chineseName: '钱总',
    role: 'Commercial & Partnerships Advisor (Advisory Board)',
    titleShort: 'Commercial Advisor',
    category: 'executive',
    image: '/team/eric-qian-privacy.jpg',
    avatarBadge: 'Advisory Board • Commercial',
    priorExperienceBadge: 'Director, Lead Technologies Group China • Enterprise Systems',
    previousHistorySnippet:
      'Accomplished technology commercialization leader with over 15 years directing enterprise business development, strategic partnerships, and multi-region IT infrastructure contracts across Greater China and Asia at Leadtech Group China (Shanghai Lead Technologies Group Co., Ltd. / 上海领跃信息技术有限公司). Advises KaoinAI Pte. Ltd. on startup commercial strategy, reseller partnerships, and early customer acquisition.',
    careerHighlights: [
      {
        period: '2012 — Present',
        role: 'Business Development Director',
        company: 'Lead Technologies Group China (Shanghai)',
        location: 'Shanghai, China',
        description:
          'Led commercial business development, Tier-1 enterprise account acquisitions, and regional low-current systems integration contracts across Greater China.',
      },
      {
        period: '2026 — Present (Platform R&D initiated 2024)',
        role: 'Advisory Board Member — Commercial & Partnerships',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore & APAC',
        description:
          'Advises KaoinAI Pte. Ltd. on early commercial traction, systems integrator channels, and customer acquisition playbooks.',
      },
    ],
    jd: {
      tagline: 'Advising KaoinAI Pte. Ltd. on Partner Channels & Early Customer Growth',
      mission:
        'To help KaoinAI Pte. Ltd. build repeatable commercial pipelines and trusted partner channels across ASEAN and Greater China.',
      mandate: [
        'Early-Stage Commercial Pipeline & Pilot Conversion Advice',
        'Systems Integrator (SI) & Reseller Channel Introductions',
        'Value Framing for Mid-Market & Enterprise Buyers',
        'Cross-Border ASEAN & Greater China Market Feedback',
      ],
      responsibilities: [
        'Advises KaoinAI Pte. Ltd. on commercial outreach playbooks and pilot-to-paid conversion milestones.',
        'Guides the founder on structuring partnerships with regional IT consultancies and ERP resellers.',
        'Provides market feedback on how business leaders evaluate data clarity and privacy ROI.',
        'Supports warm introductions to prospective early adopters and channel partners.',
      ],
      keyFocusAreas: [
        'Enterprise Pipeline Acceleration',
        'Strategic SI & Reseller Alliances',
        'Value Engineering & Commercial ROI',
        'Cross-Border ASEAN & Greater China Expansion',
      ],
      leadershipPhilosophy:
        '“In enterprise software, value is not proven by rhetoric—it is demonstrated the moment an organization’s dark, unmapped schemas become transparent, compliant, and instantly queryable. True business development is about turning regulatory friction into an unstoppable competitive edge.”',
    },
    skills: [
      'Enterprise Business Development',
      'Systems Integrator Alliances',
      'Strategic Account Management',
      'Commercial Deal Structuring',
      'Enterprise Solution Selling',
    ],
    publicRecordLinks: [
      {
        label: 'Lead Technologies Group China (上海领跃信息技术有限公司)',
        note: 'Director of Business Development & Enterprise Solutions',
      },
      {
        label: 'Enterprise Systems Integration & Commercial BD',
        note: 'Proven track record across Greater China IT infrastructure',
      },
    ],
  },
  {
    id: 'jonathan-jin',
    name: 'Jonathan Jin',
    chineseName: '金总',
    role: 'Data Infrastructure & Engineering Advisor (Advisory Board)',
    titleShort: 'Data Engineering Advisor',
    category: 'operations',
    image: '/team/jonathan-jin-privacy.jpg',
    avatarBadge: 'Advisory Board • Engineering',
    priorExperienceBadge: 'Lead Data Systems Engineer, Lead Technologies Group China',
    previousHistorySnippet:
      'Principal data infrastructure architect and systems engineer with over 16 years architecting high-throughput data extraction, enterprise ETL/ELT pipelines, and distributed database topologies at Leadtech Group China (Shanghai Lead Technologies Group Co., Ltd. / 上海领跃信息技术有限公司). Advises KaoinAI Pte. Ltd. on zero-egress metadata extraction, multi-database connectors, and scalable startup engineering.',
    careerHighlights: [
      {
        period: '2011 — Present',
        role: 'Lead Data Systems Engineer / Infrastructure Lead',
        company: 'Lead Technologies Group China (Shanghai)',
        location: 'Shanghai, China',
        description:
          'Architected enterprise-grade data networks, server infrastructure, and automated system monitoring topologies for high-security commercial facilities.',
      },
      {
        period: '2026 — Present (Platform R&D initiated 2024)',
        role: 'Advisory Board Member — Data Infrastructure & Engineering',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore & Remote',
        description:
          'Advises KaoinAI Pte. Ltd. on metadata extraction architecture, legacy ERP/database connectors, and reliable customer deployments.',
      },
    ],
    jd: {
      tagline: 'Advising KaoinAI Pte. Ltd. on Reliable Connectors & Zero-Egress Engineering',
      mission:
        'To help KaoinAI Pte. Ltd. engineer fast, dependable database connectors that inspect 2,000–3,000+ tables safely inside customer networks without operational overhead.',
      mandate: [
        'Metadata Crawler & Legacy Database Connector Advice',
        'Zero-Egress Network & On-Premises Deployment Guidance',
        'Schema Drift & Performance Optimization Reviews',
        'Startup Engineering Reliability & Scaling Mentorship',
      ],
      responsibilities: [
        'Advises KaoinAI Pte. Ltd. on connector architecture across SQL Server, MySQL, PostgreSQL, Oracle, and ERP databases.',
        'Reviews zero-egress network topologies so on-premises and private-cloud pilots deploy smoothly in under 48 hours.',
        'Provides technical guidance on scaling schema scanning across thousands of operational tables.',
        'Mentors the engineering roadmap to keep deployment lightweight for lean SME IT teams.',
      ],
      keyFocusAreas: [
        'Distributed Metadata Extraction',
        'Zero-Egress Security Pipelines',
        'Heterogeneous Database Connectors',
        'Schema Drift & Graph Optimization',
      ],
      leadershipPhilosophy:
        '“Exceptional data engineering is invisible when done right. Our mission is to engineer pipelines so mathematically secure and resilient that enterprise architects never have to worry about data leakage, pipeline downtime, or undocumented tables again.”',
    },
    skills: [
      'Distributed Data Systems',
      'Zero-Egress Metadata Extraction',
      'Schema Drift Detection',
      'High-Performance Graph Pipelines',
      'Multi-Database Internals',
    ],
    publicRecordLinks: [
      {
        label: 'Lead Technologies Group China (上海领跃信息技术有限公司)',
        note: 'Data Infrastructure & Systems Engineering Leadership',
      },
      {
        label: 'High-Throughput Enterprise Architecture',
        note: 'Mission-critical distributed systems and network topologies',
      },
    ],
  },
  {
    id: 'dr-lena-goh',
    name: 'Dr. Lena Goh Mei Ling',
    chineseName: '吴美玲博士',
    role: 'People, Culture & Talent Advisor (Advisory Board)',
    titleShort: 'People & Talent Advisor',
    category: 'people',
    image: '/team/dr-lena-goh-v2.jpg',
    avatarBadge: 'Advisory Board • People',
    priorExperienceBadge: 'Ph.D. NUS • Director, BioSensory Asia',
    previousHistorySnippet:
      'Accomplished organizational strategist, scientist, and Director of BioSensory Pte Ltd (BioSensory Asia). Holds a Ph.D. from the National University of Singapore (NUS) specializing in sensory evaluation, psychometrics, and human perceptual cognition. Over two decades, Dr. Goh managed regional operations as the exclusive Asia-Pacific partner for FIZZ Sensory Software (Biosystèmes France), conducting specialized technical training and cross-cultural analytics. Advises KaoinAI Pte. Ltd. on startup hiring, engineering culture, and leadership alignment as the company grows.',
    careerHighlights: [
      {
        period: '2004 — Present',
        role: 'Director & Regional Lead',
        company: 'BioSensory Pte Ltd (BioSensory Asia)',
        location: 'Singapore',
        description:
          'Spearheaded exclusive APAC distribution, specialized technical training, panel management systems, and ISO 8589 sensory lab design across Southeast Asia and Greater China for FIZZ Sensory Software.',
      },
      {
        period: 'Academic & Research',
        role: 'Doctor of Philosophy (Ph.D.)',
        company: 'National University of Singapore (NUS)',
        location: 'Singapore',
        description:
          'Conducted pioneering doctoral research intersecting sensory science, qualitative consumer verbatim cognition, and statistical psychometric modeling.',
      },
      {
        period: '2026 — Present (Platform R&D initiated 2024)',
        role: 'Advisory Board Member — People, Culture & Talent',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore & Malaysia',
        description:
          'Advises KaoinAI Pte. Ltd. on building a lean, high-trust startup team, hiring early engineers, and sustaining founder-team alignment.',
      },
    ],
    jd: {
      tagline: 'Advising KaoinAI Pte. Ltd. on Startup Talent, Culture & Team Alignment',
      mission:
        'To advise KaoinAI Pte. Ltd. on hiring, retaining, and aligning early engineering and customer-facing talent as the startup scales across ASEAN.',
      mandate: [
        'Early-Stage Startup Hiring & Talent Evaluation Advice',
        'Lean Engineering Culture & Psychological Safety Guidance',
        'Cross-Cultural Team Cohesion Across Singapore & ASEAN',
        'Founder Coaching & Organizational Scaling Mentorship',
      ],
      responsibilities: [
        'Advises KaoinAI Pte. Ltd. on hiring criteria and behavioral alignment for early technical and commercial hires.',
        'Guides the founder on building a high-trust, low-bureaucracy startup culture.',
        'Shares cross-cultural leadership insights for collaborating across Singapore, Malaysia, and regional markets.',
        'Mentors the growing team on sustainable pace, clear communication, and customer empathy.',
      ],
      keyFocusAreas: [
        'Cognitive & Behavioral Psychometrics',
        'High-Performance Culture Design',
        'Cross-Cultural Team Cohesion',
        'Elite AI Talent Acquisition',
      ],
      leadershipPhilosophy:
        '“Building world-changing AI systems is not simply a technical challenge—it is fundamentally a human challenge. When brilliant minds are granted deep trust, psychological clarity, and zero bureaucratic friction, their capacity for innovation becomes limitless.”',
    },
    skills: [
      'Organizational Psychology',
      'Sensory & Cognitive Science',
      'Deep-Tech Talent Acquisition',
      'Cross-Cultural Leadership',
      'Continuous Learning Frameworks',
    ],
    publicRecordLinks: [
      {
        label: 'BioSensory Asia & FIZZ Regional Distribution',
        note: 'Director & Regional Lead for Biosystèmes sensory platforms',
      },
      {
        label: 'National University of Singapore (NUS)',
        note: 'Doctor of Philosophy (Ph.D.) Alumna',
      },
    ],
  },
]
