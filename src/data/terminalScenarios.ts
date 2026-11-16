export interface ScenarioStage {
  stageNumber: number
  title: string
  subtitle: string
  content: string
  language: 'sql' | 'json' | 'text'
  highlights?: string[]
}

export interface TerminalScenario {
  id: 'postgresql-zero-egress' | 'snowflake-mas-trm' | 'bigquery-living-knowledgebase'
  name: string
  engine: string
  pillLabel: string
  complianceBadge: string
  latencyMetric: string
  description: string
  stages: ScenarioStage[]
  policySummary: {
    rule: string
    status: 'VERIFIED' | 'COMPLIANT' | 'RECONCILED'
    egressBytes: number
    latencyMs: number
    auditCitation: string
  }
}

export const TERMINAL_SCENARIOS: TerminalScenario[] = [
  {
    id: 'postgresql-zero-egress',
    name: 'PostgreSQL (Zero-Egress Ingestion)',
    engine: 'PostgreSQL 16',
    pillLabel: 'PostgreSQL Zero-Egress',
    complianceBadge: 'Zero Customer Data Egress',
    latencyMetric: '12ms parse latency',
    description:
      'Deterministic AST parser catalogs structural metadata in <15ms with 0 bytes of customer operational records leaving the self-hosted VPC boundary.',
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: DDL Ingestion',
        subtitle: 'Production Schema Migration SQL',
        language: 'sql',
        content: `CREATE TABLE enterprise_customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pan_encrypted BYTEA NOT NULL,
  corporate_name TEXT NOT NULL,
  kyc_status VARCHAR(32) DEFAULT 'PENDING',
  created_at TIMESTAMPTZ DEFAULT clock_timestamp()
);`,
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Lexical & AST Tokenizer',
        subtitle: 'Syntactic Grammar Tree (No Raw Values Extracted)',
        language: 'json',
        content: `[
  { "type": "CREATE_TABLE", "target": "enterprise_customers" },
  { "type": "COLUMN_DEF", "name": "id", "data_type": "UUID", "is_pk": true },
  { "type": "COLUMN_DEF", "name": "pan_encrypted", "data_type": "BYTEA", "sensitivity": "HIGH_PII" },
  { "type": "COLUMN_DEF", "name": "corporate_name", "data_type": "TEXT", "sensitivity": "STANDARD" },
  { "type": "COLUMN_DEF", "name": "kyc_status", "data_type": "VARCHAR(32)", "default": "PENDING" }
]`,
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Column Dependency Graph',
        subtitle: 'Cryptographic & Lineage Topology',
        language: 'text',
        content: `Topology Graph:
├── enterprise_customers.id
│   └── [Constraint]: PRIMARY KEY (b-tree index)
├── enterprise_customers.pan_encrypted
│   ├── [Policy]: Singapore PDPA Sec 4(2) Protection Obligation
│   └── [Crypto]: AES-256-GCM Envelope Encryption Required
└── enterprise_customers.corporate_name
    └── [Classification]: Entity Identity Attribute`,
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Zero-Egress Verification',
        subtitle: 'Network Perimeter & Security Enforcement',
        language: 'text',
        content: `[INGESTION GATEWAY]: Inspection executed in air-gapped memory sandbox.
[DATA LEAK AUDIT]: Operational row records inspected: 0 bytes.
[NETWORK GATE]: External outbound network egress: DENIED (Air-gapped VPC).
[STATUS]: Schema metadata safely registered to KaoinAI Living Knowledgebase.`,
      },
    ],
    policySummary: {
      rule: 'Singapore PDPA Sec 4(2) & Zero-Egress Guarantee',
      status: 'VERIFIED',
      egressBytes: 0,
      latencyMs: 12,
      auditCitation: 'PDPA 2012 Sec 4(2) & ISO/IEC 27001:2022 A.8.24',
    },
  },
  {
    id: 'snowflake-mas-trm',
    name: 'Snowflake (MAS TRM & Table-Bound DPIA)',
    engine: 'Snowflake Enterprise',
    pillLabel: 'Snowflake MAS TRM & DPIA',
    complianceBadge: 'MAS TRM Sec 11/12 & PDPA Sec 24',
    latencyMetric: '18ms evaluation',
    description:
      'Automated Data Protection Impact Assessment (DPIA) and Record of Processing Activities (RoPA) generation for cross-table joins containing payment card telemetry.',
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: Multi-Table Join Query',
        subtitle: 'Cross-Domain Financial Analytics Query',
        language: 'sql',
        content: `SELECT
  o.settlement_id,
  c.card_token_hash,
  o.clearing_amount_sgd,
  c.masked_account_identifier
FROM financial_settlements o
INNER JOIN cardholder_vault c ON o.cardholder_id = c.vault_uuid
WHERE o.settlement_date >= CURRENT_DATE - 30;`,
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Lexical & AST Tokenizer',
        subtitle: 'Join Relationship & Column Projection Extraction',
        language: 'json',
        content: `[
  { "type": "SELECT_STMT" },
  { "type": "PROJECTIONS", "columns": ["settlement_id", "card_token_hash", "clearing_amount_sgd", "masked_account_identifier"] },
  { "type": "JOIN", "mode": "INNER", "left": "financial_settlements", "right": "cardholder_vault" },
  { "type": "JOIN_CONDITION", "predicate": "o.cardholder_id = c.vault_uuid" },
  { "type": "FILTER", "column": "settlement_date", "window_days": 30 }
]`,
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Column Dependency Graph',
        subtitle: 'Cross-Schema Entity Correlation & DPIA Vector',
        language: 'text',
        content: `Join Edge: financial_settlements.cardholder_id ↔ cardholder_vault.vault_uuid
├── Data Classification: Financial Account Identifier
├── Intermediary Risk Level: Critical (Tier-1 MAS TRM Scope)
├── Data Protection Impact Assessment (DPIA): Automated Scan Triggered
└── Statutory RoPA Identifier: #SG-TRM-8842-FIN`,
      },
      {
        stageNumber: 4,
        title: 'Stage 4: MAS TRM & PDPA Enforcement',
        subtitle: 'Dual-Custodian Key & RoPA Ledgering',
        language: 'text',
        content: `[MAS TRM SEC 11.2]: Access control matrix verified for role 'FIN_ANALYST'.
[MAS TRM SEC 12.1]: Cyber resilience logging confirmed.
[PDPA SEC 24]: Data intermediary protection obligations confirmed.
[AUDIT ARTIFACT]: RoPA log entry #SG-TRM-8842 dispatched to institutional audit trail.`,
      },
    ],
    policySummary: {
      rule: 'Monetary Authority of Singapore (MAS) TRM Sec 11/12 & PDPA Sec 24',
      status: 'COMPLIANT',
      egressBytes: 0,
      latencyMs: 18,
      auditCitation: 'MAS TRM Guidelines Sec 11.2 & PDPA Art. 24',
    },
  },
  {
    id: 'bigquery-living-knowledgebase',
    name: 'BigQuery (Living Knowledgebase Text-to-SQL)',
    engine: 'Google BigQuery',
    pillLabel: 'BigQuery Living Knowledgebase',
    complianceBadge: '0 Hallucinations Guaranteed',
    latencyMetric: '14ms AST verification',
    description:
      'Schema-grounded semantic verification intercepting LLM hallucinations before analytical queries touch enterprise data warehouses.',
    stages: [
      {
        stageNumber: 1,
        title: 'Stage 1: LLM Candidate SQL Query',
        subtitle: 'Natural Language Query Output from AI Agent',
        language: 'sql',
        content: `-- Prompt: "Show premium corporate subscribers with billing exceeding $10,000"
-- Candidate SQL generated by LLM:
SELECT
  s.enterprise_id,
  b.total_billed_usd,
  s.tier_status
FROM analytics_warehouse.enterprise_subscriptions s
JOIN analytics_warehouse.billing_invoices b ON s.user_id = b.account_id
WHERE s.tier_status = 'PREMIUM' AND b.total_billed_usd > 10000;`,
      },
      {
        stageNumber: 2,
        title: 'Stage 2: Lexical & AST Tokenizer',
        subtitle: 'Abstract Syntax Validation Against Live Schema DDL',
        language: 'json',
        content: `[
  { "type": "AST_VALIDATION_SCAN" },
  { "target_table": "analytics_warehouse.enterprise_subscriptions" },
  { "join_clause": { "left": "s.user_id", "right": "b.account_id" } },
  { "schema_check": "FAIL", "reason": "Column 's.user_id' does not exist in live BigQuery catalog." }
]`,
      },
      {
        stageNumber: 3,
        title: 'Stage 3: Column Dependency Graph',
        subtitle: 'Semantic Disambiguation & Self-Healing Topology',
        language: 'text',
        content: `Live Catalog Inspection:
├── Table: analytics_warehouse.enterprise_subscriptions
│   ├── Verified Columns: [enterprise_id, tier_status, contract_start]
│   └── Missing Column: user_id ❌
└── Self-Healing Match:
    ├── Primary Key: enterprise_id
    └── Target Foreign Key: billing_invoices.enterprise_id ✅
    └── Disambiguation Confidence: 99.8% (Semantic Graph Distance = 0)`,
      },
      {
        stageNumber: 4,
        title: 'Stage 4: Reconciled Grounded Query',
        subtitle: 'Hallucination Prevented & Deterministic Safety Gate',
        language: 'text',
        content: `[AST VERIFIER]: Hallucinated join condition 's.user_id = b.account_id' intercepted!
[AUTO-HEALED]: Rewritten to 's.enterprise_id = b.enterprise_id'.
[SAFETY CHECK]: Warehouse cost projection: 0.12 MB scanned (Partition-pruned).
[EXECUTION STATUS]: Query safe for production BigQuery execution.`,
      },
    ],
    policySummary: {
      rule: 'Deterministic Living Schema AST Grounding',
      status: 'RECONCILED',
      egressBytes: 0,
      latencyMs: 14,
      auditCitation: 'Enterprise Data Governance Standard AST-2026',
    },
  },
]
