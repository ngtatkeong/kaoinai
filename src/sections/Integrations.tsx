import { Database, Cloud, Layers } from 'lucide-react'

const INTEGRATION_GROUPS = [
  {
    group: 'Databases',
    icon: Database,
    items: ['PostgreSQL', 'MySQL', 'Microsoft SQL Server', 'Supabase', 'MongoDB'],
  },
  {
    group: 'Data Warehouses & Lakehouses',
    icon: Cloud,
    items: ['Snowflake', 'Google BigQuery', 'Amazon Redshift', 'Databricks'],
  },
  {
    group: 'Business Systems & ERPs',
    icon: Layers,
    items: ['Oracle NetSuite', 'SAP S/4HANA', 'Salesforce CRM', 'Custom JDBC / ODBC'],
  },
]

export default function Integrations() {
  return (
    <section
      id="integrations"
      className="py-16 sm:py-20 bg-muted/30 border-b border-border/60 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
            Read-Only Connectivity
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Connects to Your Existing Data Stack
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Connect securely via read-only credentials in up to 5 minutes. Actual speed depends on network latency, credential authorisation, and indexing scope.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {INTEGRATION_GROUPS.map((group) => {
            const Icon = group.icon
            return (
              <div
                key={group.group}
                className="bg-card text-card-foreground rounded-2xl border border-border p-6 space-y-4 shadow-2xs"
              >
                <div className="flex items-center gap-2.5 pb-3 border-b border-border/60">
                  <div className="w-9 h-9 rounded-lg bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 flex items-center justify-center shrink-0">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-bold text-base text-foreground">{group.group}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((name) => (
                    <li
                      key={name}
                      className="px-3 py-1.5 rounded-lg bg-muted/60 border border-border/70 text-xs font-medium text-foreground"
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
