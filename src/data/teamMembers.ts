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
  email?: string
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
    image: '/team/yip-foo-kiong.jpg',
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
        'Enterprise Enterprise Go-To-Market',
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
    email: 'hello@kaoinai.com',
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
    image: '/team/ng-tat-keong.jpg',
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
          'Architected distributed database engines, schema optimization pipelines, high-throughput financial transaction processing, and enterprise data warehouses.',
      },
      {
        period: '2024 — Present',
        role: 'Founder & Chief Technology Officer / DPO',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Singapore',
        description:
          'Architected the living DB knowledgebase engine, table-bound DPIA mathematical validation, and zero-raw-data metadata replication protocols.',
      },
    ],
    jd: {
      tagline: 'Math-First, Zero-Egress Database Intelligence with Verifiable Precision',
      mission:
        'To mathematically eradicate LLM hallucinations in enterprise data workflows by anchoring agentic reasoning directly to living system catalogs and automated regulatory graphs.',
      mandate: [
        'Core Algorithmic & Living Metadata Mesh R&D',
        'Zero-Raw-Data Replication Security Architecture',
        'Automated Regulatory Mapping (Singapore PDPA §13 & MAS TRM)',
        'Statutory Data Protection Officer (DPO) Execution',
      ],
      responsibilities: [
        'Leads all core architectural design across query planning, schema drift monitoring, column-level data lineage, and vector semantic indexes.',
        'Guarantees strict zero-egress security: ensures KaoinAI agents query exclusively against database system catalogs (information_schema) while raw customer records remain air-gapped.',
        'Spearheads automated table-bound Data Protection Impact Assessments (DPIA) and Records of Processing Activities (RoPA) directly tied to schema definitions.',
        'Manages customer cryptographic isolation, SOC 2 Type II controls, and automated dbt code generator integrity.',
      ],
      keyFocusAreas: [
        'Autonomous Schema Drift Detection',
        'Graph-Based Lineage Propagation',
        'Zero-Knowledge Metadata Security',
        'Statutory Singapore PDPA Governance',
      ],
      leadershipPhilosophy:
        '“If an enterprise LLM cannot trace every single claim to an exact column definition, foreign key constraint, and audit timestamp, it is not an enterprise tool—it is a catastrophic risk waiting to materialize. We build absolute determinism into every layer of our stack.”',
    },
    skills: [
      'Database Internals & Catalogs',
      'MAS TRM & Singapore PDPA',
      'Living Knowledge Graphs',
      'Distributed Systems Architecture',
      'Zero-Egress Security Vaults',
    ],
    email: 'tk.ng@kaoinai.com',
    publicRecordLinks: [
      {
        label: 'National University of Singapore (NUS B.Sc. CompSci)',
        note: 'Class of 1989 Computer Science Alumni',
      },
      {
        label: 'KaoinAI Singapore Statutory DPO Record',
        url: '/privacy',
        note: 'Designated Data Protection Officer: tk.ng@kaoinai.com',
      },
    ],
  },
  {
    id: 'tony-boyle',
    name: 'Tony Boyle',
    role: 'Chief Operating Officer (COO)',
    titleShort: 'COO',
    category: 'operations',
    image: '/team/tony-boyle.jpg',
    avatarBadge: 'Global Operations Leader',
    priorExperienceBadge: 'Former Director of MDM, Oracle Asia Pacific',
    previousHistorySnippet:
      'Internationally renowned enterprise data management executive and former Director of Master Data Management (MDM) for Oracle’s Asia Pacific Division. Across a distinguished career at Oracle Corporation and global enterprise technology leaders, Tony championed Next-Generation MDM architectures, Siebel Universal Customer Master (UCM) implementations, and unified customer data hub strategies across APAC and global markets. Brings unparalleled operational rigor, enterprise software scalability, and Fortune 100 customer success governance to KaoinAI.',
    careerHighlights: [
      {
        period: 'Oracle Corporation',
        role: 'Director, Master Data Management (MDM)',
        company: 'Oracle Asia Pacific Division',
        location: 'Sydney / Singapore / APAC',
        description:
          'Authored and presented benchmark industry methodologies including “Next Generation Master Data Management” and “Achieving a Single View of Customer with Siebel Universal Customer Master”. Led MDM solutions strategy for tier-1 enterprises across the Asia-Pacific region.',
      },
      {
        period: '2024 — Present',
        role: 'Chief Operating Officer',
        company: 'KaoinAI Pte. Ltd.',
        location: 'Global SaaS / APAC',
        description:
          'Commands global cloud operations, mission-critical 99.9% uptime SLAs, customer implementation engineering, and enterprise partner integrations.',
      },
    ],
    jd: {
      tagline: 'Bridging Tier-1 Enterprise MDM Disciplines with Modern Autonomous AI Infrastructure',
      mission:
        'To scale KaoinAI’s operational engine into a world-class, frictionless global delivery ecosystem—ensuring that every enterprise customer transitions from legacy data chaos to automated clarity in hours, not months.',
      mandate: [
        'Global Cloud Operations & 99.9% Enterprise SLA Delivery',
        'Customer Success, Implementation Engineering & Time-to-Value',
        'ERP & Legacy Data Hub Migrations (SAP, Oracle, Siebel, Salesforce)',
        'Enterprise Partner Enablement & Systems Integrator Mesh',
      ],
      responsibilities: [
        'Directs global operational infrastructure, cloud deployment pipelines, customer onboarding workflows, and 24/7/365 tier-1 enterprise technical support.',
        'Translates decades of Oracle MDM best practices into automated KaoinAI onboarding playbooks, slashing enterprise data catalog setup time by over 80%.',
        'Standardizes enterprise security certifications, vendor risk assessments, third-party audits, and SOC 2 Type II compliance procedures.',
        'Collaborates directly with Fortune 500 Chief Data Officers (CDOs) and Chief Information Officers (CIOs) to guarantee concrete business ROI and data governance maturity.',
      ],
      keyFocusAreas: [
        'Master Data Management (MDM)',
        'Enterprise Cloud SLA Governance',
        'Rapid Time-to-Value Deployments',
        'Global Channel & Delivery Operations',
      ],
      leadershipPhilosophy:
        '“Master Data Management failed for twenty years because it relied on armies of consultants manually writing rules that decayed the moment they were committed. KaoinAI fixes this forever: autonomous, living metadata that self-synchronizes with real production changes.”',
    },
    skills: [
      'Master Data Management (MDM)',
      'Oracle & Siebel Enterprise Hubs',
      'Enterprise SLA Governance',
      'Global Technical Operations',
      'Fortune 100 Customer Success',
    ],
    email: 'partners@kaoinai.com',
    publicRecordLinks: [
      {
        label: 'Oracle Asia Pacific MDM Architecture Presentations',
        note: 'Keynote Speaker & Author: Next Generation MDM & Siebel UCM',
      },
      {
        label: 'InSync & Enterprise Architecture Archives',
        note: 'Director, Master Data Management, Oracle APAC',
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
    image: '/team/dr-lena-goh.jpg',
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
    email: 'hello@kaoinai.com',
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
