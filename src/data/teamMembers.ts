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
    role: 'Chief Executive Officer (CEO)',
    titleShort: 'CEO',
    category: 'executive',
    image: '/team/yip-foo-kiong-v2.jpg',
    avatarBadge: 'Executive Leadership',
    priorExperienceBadge: 'Ex-Lead Technologies Group (China & Singapore)',
    previousHistorySnippet:
      'Seasoned enterprise technology veteran with over 25 years leading cross-border mission-critical systems integration and digital engineering across Greater China, Singapore, and Southeast Asia. Formerly served as Director & Legal Representative at Shanghai Lead Technologies Group Co., Ltd. (上海领跃信息技术有限公司) and corporate leader for Lead Tech Group International (Singapore & Hong Kong), executing digital infrastructure, smart facilities, and mission-critical network deployments for Fortune 500 and Global 1000 enterprises.',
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
        period: '2024 — Present',
        role: 'Chief Executive Officer',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore & Malaysia',
        description:
          'Drives corporate strategy, global SaaS commercialization, enterprise ecosystem partnerships, and institutional capital deployment.',
      },
    ],
    jd: {
      tagline: 'Orchestrating Autonomous Data Governance for the Global Enterprise Era',
      mission:
        'To establish KaoinAI as the global benchmark in enterprise data intelligence—transforming dark, undocumented database schemas into living, hallucination-free knowledge graphs with uncompromising commercial execution.',
      mandate: [
        'Corporate Strategy & Global Commercial Expansion',
        'Cross-Border Enterprise SaaS Scaling (ASEAN, Greater China, North America)',
        'Tier-1 Cloud Provider & Enterprise Database Alliances',
        'Institutional Investor Relations & Capital Allocation',
      ],
      responsibilities: [
        'Formulates and executes KaoinAI’s macro product strategy and regional go-to-market roadmaps across financial services, healthcare, and enterprise ERP sectors.',
        'Forges high-level strategic distribution alliances with global database providers, hyperscale cloud vendors, and top-tier management consultancies.',
        'Oversees cross-border corporate governance, multi-jurisdiction regulatory compliance, and fiscal discipline across Singapore, Malaysia, and international entities.',
        'Champions a customer-first engineering culture that turns complex regulatory mandates (PDPA, GDPR, MAS TRM) into seamless software ROI.',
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
        period: '2024 — Present',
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
    role: 'Chief Operating Officer (COO)',
    titleShort: 'COO',
    category: 'operations',
    image: '/team/tony-boyle-v2.jpg',
    avatarBadge: 'Global Operations & MDM',
    priorExperienceBadge: 'Former Director of MDM, Oracle Asia Pacific',
    previousHistorySnippet:
      'Distinguished enterprise master data management pioneer with extensive executive leadership across Asia-Pacific and EMEA. Previously served as Director of Master Data Management (MDM) for Oracle Asia Pacific, championing enterprise customer hubs, Siebel Universal Customer Master architectures, and cross-enterprise data consolidation. Renowned keynote presenter and author of landmark technical frameworks including "Next Generation Master Data Management" and "Achieving a Single View of Customer". Directs global customer delivery, solution architecture, and strategic enterprise implementations at KaoinAI.',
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
        period: '2024 — Present',
        role: 'Chief Operating Officer (COO)',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore & International',
        description:
          'Orchestrates global commercial delivery, enterprise onboarding operations, professional services, and high-stakes database audit deployments.',
      },
    ],
    jd: {
      tagline: 'Translating Decades of Enterprise Master Data Heritage into Operational Velocity',
      mission:
        'To establish flawless global customer delivery operations that enable enterprises to integrate, catalog, and trust their disparate data ecosystems in days rather than multi-year consulting cycles.',
      mandate: [
        'Global Enterprise Deployment Operations & Delivery Assurance',
        'Customer Success Architecture & Professional Services Leadership',
        'Operational Scalability, SLA Precision & Enterprise Security Audits',
        'Partner Delivery Ecosystem & Strategic SI Enablement',
      ],
      responsibilities: [
        'Directs KaoinAI’s global customer operations, ensuring high-touch white-glove onboarding for banking, insurance, and healthcare enterprise clients.',
        'Injects battle-tested Oracle MDM methodologies into KaoinAI’s automated cataloging pipelines to resolve customer data fragmentation at scale.',
        'Maintains world-class SLAs for continuous enterprise audit support, disaster recovery verification, and real-time support channels.',
        'Empowers systems integration partners with repeatable deployment runbooks, architecture certification programs, and rapid-value proof-of-concepts.',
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
    role: 'Chief Strategy and Finance Officer (CSFO)',
    titleShort: 'CSFO',
    category: 'executive',
    image: '/team/dennis-ng-v2.jpg',
    avatarBadge: 'Capital Markets & Fiscal Governance',
    priorExperienceBadge: 'Former Regional Controller & CFO, Gamuda (Middle East & Vietnam)',
    previousHistorySnippet:
      'Distinguished international corporate finance and infrastructure veteran with over 26 years leading multi-billion-dollar fiscal operations, cross-border treasury, and multinational expansions across Southeast Asia and the Middle East. Over his extensive 26-year tenure with Malaysian infrastructure titan Gamuda Berhad, Dennis served as Regional Financial Controller overseeing operations across the Middle East (Qatar, Bahrain), India, and Vietnam, and later as Chief Financial Officer (CFO) and Chief Executive Officer of Gamuda Land Vietnam. Subsequently served as CEO of Novaland Group (Vietnam) and corporate leader at Tropicana Corporation Berhad. At KaoinAI, he directs institutional capital strategy, international fiscal governance, and global SaaS financial engineering.',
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
        period: '2024 — Present',
        role: 'Chief Strategy and Finance Officer (CSFO)',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore & International',
        description:
          'Heads global corporate strategy, finance, investor syndication, multi-currency treasury operations, and cross-border fiscal architecture supporting KaoinAI’s international expansion.',
      },
    ],
    jd: {
      tagline: 'Engineering Institutional Capital, Multi-Jurisdiction Governance, and Scalable Fiscal Architecture',
      mission:
        'To establish a world-class institutional financial framework and capital allocation engine that accelerates KaoinAI’s global expansion across ASEAN, the Middle East, and Western markets with unshakeable fiscal discipline.',
      mandate: [
        'Institutional Capital Strategy, Private Equity & International Fundraising',
        'Multi-Jurisdiction Fiscal Governance & Cross-Border Tax Structuring (Singapore, Malaysia, Middle East)',
        'Enterprise Contract Financial Engineering & SaaS Unit Economics Optimization',
        'Global M&A, Joint Venture Architectures & Investor Relations',
      ],
      responsibilities: [
        'Architects KaoinAI’s global financial operating model, managing cross-border treasury, currency hedging, and multi-entity consolidation across Singapore, Malaysia, and overseas subsidiaries.',
        'Leverages decades of cross-border experience in the Middle East and Southeast Asia to negotiate institutional-grade enterprise contracts, payment rails, and vendor financing facilities.',
        'Implements rigorous SaaS financial metrics (ARR, NRR, CAC payback, gross margin discipline) across KaoinAI’s cloud-hosted and on-premise air-gapped deployment models.',
        'Leads audit committee governance, ensuring continuous adherence to International Financial Reporting Standards (IFRS) and Singapore Financial Reporting Standards (SFRS).',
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
    role: 'Business Development Director',
    titleShort: 'BD Director',
    category: 'executive',
    image: '/team/eric-qian-privacy.jpg',
    avatarBadge: 'Commercial Strategy & BD',
    priorExperienceBadge: 'Ex-Lead Technologies Group China • Enterprise Systems',
    previousHistorySnippet:
      'Accomplished technology commercialization leader with over 15 years directing enterprise business development, strategic partnerships, and multi-region IT infrastructure contracts across Greater China and Asia. Formerly spearheaded enterprise commercial strategy and systems deployment at Leadtech Group China (Shanghai Lead Technologies Group Co., Ltd. / 上海领跃信息技术有限公司). At KaoinAI, drives global commercial expansion, enterprise data mesh adoption, and top-tier systems integrator distribution channels.',
    careerHighlights: [
      {
        period: '2012 — 2024',
        role: 'Business Development Director',
        company: 'Lead Technologies Group China (Shanghai)',
        location: 'Shanghai, China',
        description:
          'Led commercial business development, Tier-1 enterprise account acquisitions, and regional low-current systems integration contracts across Greater China.',
      },
      {
        period: '2024 — Present',
        role: 'Business Development Director',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore & International',
        description:
          'Directs global enterprise client acquisition, strategic systems integrator partnerships, and commercialization of KaoinAI autonomous data governance platforms.',
      },
    ],
    jd: {
      tagline: 'Bridging Mission-Critical Enterprise Needs with Autonomous Data Intelligence',
      mission:
        'To establish KaoinAI as the mission-critical data governance platform of choice for Global 2000 enterprises—converting dark database architectures into unshakeable commercial velocity.',
      mandate: [
        'Global Enterprise Business Development & Strategic Client Acquisition',
        'Tier-1 Systems Integrator (SI) & Cloud Provider Alliances',
        'Enterprise Value Engineering & Solution Architecture Alignment',
        'Commercial Go-To-Market Scaling Across ASEAN & Greater China',
      ],
      responsibilities: [
        'Develops and executes KaoinAI’s enterprise sales playbooks, multi-year pipeline strategy, and enterprise expansion roadmaps across financial services and healthcare sectors.',
        'Builds high-leverage commercial relationships with global IT consultancies, cloud hyperscalers, and enterprise database resellers.',
        'Translates intricate compliance mandates (MAS TRM, PDPA, GDPR) into clear ROI frameworks that resonate with enterprise CIOs and Chief Risk Officers.',
        'Coordinates cross-functional teams between data engineering, sales, and client security auditors to accelerate enterprise procurement cycles.',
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
    role: 'Data Engineering Director',
    titleShort: 'Data Engineering Director',
    category: 'operations',
    image: '/team/jonathan-jin-privacy.jpg',
    avatarBadge: 'Data Systems & Engineering',
    priorExperienceBadge: 'Ex-Lead Technologies Group China • Data Infrastructure',
    previousHistorySnippet:
      'Principal data infrastructure architect and systems engineer with over 16 years architecting high-throughput data extraction, enterprise ETL/ELT pipelines, and distributed database topologies. Formerly led core data systems and engineering infrastructure at Leadtech Group China (Shanghai Lead Technologies Group Co., Ltd. / 上海领跃信息技术有限公司). Directs KaoinAI’s core data engineering team, overseeing automated metadata discovery, zero-raw-data-egress schema extraction, and sub-second semantic graph synchronization.',
    careerHighlights: [
      {
        period: '2011 — 2024',
        role: 'Lead Data Systems Engineer / Infrastructure Lead',
        company: 'Lead Technologies Group China (Shanghai)',
        location: 'Shanghai, China',
        description:
          'Architected enterprise-grade data networks, server infrastructure, and automated system monitoring topologies for high-security commercial facilities.',
      },
      {
        period: '2024 — Present',
        role: 'Data Engineering Director',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore',
        description:
          'Heads KaoinAI’s data engineering engine, building zero-egress metadata extractors, multi-database lineage engines, and real-time schema drift crawlers.',
      },
    ],
    jd: {
      tagline: 'Constructing the Real-Time Foundation for Zero-Egress Autonomous Metadata',
      mission:
        'To build an unshakeable, real-time data engineering engine that inspects complex heterogeneous enterprise databases without moving raw records, converting legacy schemas into living intelligence.',
      mandate: [
        'High-Throughput Distributed Metadata Crawler & Extractor Engine',
        'Zero-Raw-Data-Egress Security & Mathematical Privacy Enforcement',
        'Heterogeneous Connector Architecture (Oracle, PostgreSQL, MySQL, Snowflake, BigQuery)',
        'Automated Real-Time Schema Drift Detection & Graph Indexing',
      ],
      responsibilities: [
        'Architects and scales KaoinAI’s distributed metadata discovery engine across on-premises bare-metal, private cloud, and multi-cloud database topologies.',
        'Guarantees mathematical zero-raw-data-egress by enforcing strict AST and schema-only reflection protocols that prevent sensitive table records from ever leaving client perimeters.',
        'Develops low-latency schema change data capture (CDC) mechanisms to detect DDL modifications and schema drift in real time.',
        'Partners closely with the CTO to optimize graph query response times across enterprise knowledge graphs containing millions of entities and relationships.',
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
    role: 'Head of People & Talent / Chief HR Officer',
    titleShort: 'Head of HR & Talent',
    category: 'people',
    image: '/team/dr-lena-goh-v2.jpg',
    avatarBadge: 'Organizational & People Lead',
    priorExperienceBadge: 'Ph.D. NUS • Former Director, BioSensory Asia',
    previousHistorySnippet:
      'Accomplished organizational strategist, scientist, and former Director of BioSensory Pte Ltd (BioSensory Asia). Holds a Ph.D. from the National University of Singapore (NUS) specializing in sensory evaluation, psychometrics, and human perceptual cognition. Over two decades, Dr. Goh managed regional operations as the exclusive Asia-Pacific partner for FIZZ Sensory Software (Biosystèmes France), conducting specialized technical training, ISO 8589 sensory lab implementations, and cross-cultural sensory analytics. At KaoinAI, she applies cognitive science and psychometrics to build high-empathy, intellectually rigorous AI engineering teams.',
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
        period: '2024 — Present',
        role: 'Head of People, Culture & Talent',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore & Malaysia',
        description:
          'Directs global human capital strategy, neurodiverse engineering culture, behavioral alignment, and high-performance talent acquisition for deep-tech AI teams.',
      },
    ],
    jd: {
      tagline: 'Fusing Cognitive Science, Empathy, and Organizational Rigor in AI Engineering',
      mission:
        'To build an extraordinary, high-retention engineering culture at KaoinAI where elite distributed-systems architects, AI researchers, and compliance experts thrive in psychological safety, relentless curiosity, and absolute intellectual honesty.',
      mandate: [
        'Global Talent Acquisition & Deep-Tech Engineering Recruitment',
        'Cognitive Psychology & High-Performance Team Dynamics',
        'Remote-First Culture, Transparency & Psychological Safety',
        'Leadership Development, Continuous Learning & Wellbeing',
      ],
      responsibilities: [
        'Architects KaoinAI’s global human resources operating model across Singapore, Malaysia, and distributed remote tech hubs.',
        'Applies psychometric evaluation frameworks and cognitive assessment methodologies to recruit top-tier computer scientists, data engineers, and AI practitioners.',
        'Nurtures an inclusive, high-accountability organizational climate that eliminates corporate bureaucracy, promotes fast feedback loops, and celebrates deep technical craftsmanship.',
        'Designs continuous mentorship pathways, competitive equity structures, and health-first wellbeing initiatives tailored to intense deep-tech innovation cycles.',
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
