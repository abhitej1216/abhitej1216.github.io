export interface ProjectMetric {
  label: string;
  value: string;
  subtext?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  company: string;
  period: string;
  category: 'Cloud Migration' | 'Data Platform' | 'Cloud Analytics' | 'Automation';
  accent: string;
  problem: string;
  solution: string;
  metrics: ProjectMetric[];
  highlights: string[];
  stack: string[];
  architectureSteps: { stage: string; detail: string }[];
  githubUrl: string;
  repoNote: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'work' | 'education';
  summary: string;
  projects?: {
    name: string;
    tech: string;
    bullets: string[];
  }[];
  meta?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  credentialUrl: string;
  focus: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  tagline: string;
  skills: string[];
  accent: 'cyan' | 'violet' | 'emerald' | 'amber' | 'sky';
  span: string;
  statLabel: string;
  statValue: string;
}

export const PROFILE = {
  name: 'Abhijeet Singh Chauhan',
  firstName: 'Abhijeet',
  initials: 'AC',
  roleLine: 'Data Engineer | Snowflake, Databricks, dbt, Dagster | Python, SQL | AWS, Azure',
  headline: 'Building scalable ELT pipelines & resilient cloud data platforms.',
  aboutSummary:
    'Data Engineer with 2.5+ years of experience designing and delivering scalable ELT pipelines on Snowflake, Databricks, AWS, and Azure. Skilled in cloud data migration, data modeling, and workflow orchestration, with a record of improving performance and reliability in data pipelines.',
  valueProp:
    'I design cloud data migrations, incremental dbt models, and orchestrated ELT platforms across Snowflake, Databricks, Dagster, AWS, and Azure — turning multi-source operational data into reliable, analytics-ready datasets.',
  location: 'Noida, India',
  phone: '+91-9027018900',
  email: 'abhijeetchauhan000@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abhijeet-chauhan1216',
  github: 'https://github.com/abhitej1216',
  resumePath: '/Abhijeet_Singh_Chauhan_Resume.pdf',
  currentRole: 'Data Engineer @ Infosys',
};

export const HERO_METRICS = [
  {
    value: '200+',
    label: 'Snowflake Pipelines',
    detail: '25 TB ingested via Snowpipe',
  },
  {
    value: '20M+',
    label: 'Rows Migrated',
    detail: '18+ scheduled Dagster pipelines',
  },
  {
    value: '65%',
    label: 'Faster Batch Archival',
    detail: '45 hrs reduced to 15 hrs',
  },
  {
    value: '+40%',
    label: 'Query Performance',
    detail: 'Databricks SQL & partition tuning',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bigquery-snowflake-migration',
    number: '01',
    title: 'BigQuery to Snowflake Migration',
    subtitle: 'Dagster Orchestration, YAML-Driven Ingestion & Incremental dbt',
    company: 'Infosys',
    period: 'Nov 2024 – Present',
    category: 'Cloud Migration',
    accent: '#38BDF8',
    problem:
      'Analytics data spanned BigQuery, APIs, PostgreSQL, and Azure Blob Storage with manual run cycles (~2 hours each), inconsistent staging checks, and intermittent Dagster job timeouts from duplicated credential logic.',
    solution:
      'Migrated 25+ tables with Dagster and YAML-driven ingestion featuring staging quality checks, delivered 18+ scheduled pipelines and 10+ incremental dbt models, and built a centralized, unit-tested Azure credential helper with configurable timeouts.',
    metrics: [
      { label: 'Tables Migrated', value: '25+', subtext: 'BigQuery → Snowflake' },
      { label: 'Rows Moved', value: '20M+', subtext: '18+ scheduled pipelines' },
      { label: 'dbt Models', value: '10+', subtext: 'incremental facts, dims & views' },
    ],
    highlights: [
      'Migrated 25+ tables from BigQuery to Snowflake with Dagster and YAML-driven ingestion, applying null checks, timestamp standardization, and deduplication through staging tables.',
      'Delivered 18+ scheduled pipelines from APIs, PostgreSQL, and Azure Blob Storage, moving 20M+ rows and eliminating ~2 hours of manual runs per cycle.',
      'Developed 10+ incremental dbt models (facts, dimensions, views) for campaign, user identity, loyalty, SEO, and propensity data.',
      'Resolved intermittent Dagster job timeouts by building a centralized, unit-tested Azure credential helper with configurable timeouts, replacing duplicated logic across shared handlers.',
    ],
    stack: [
      'Dagster',
      'dbt',
      'Python',
      'Snowflake',
      'BigQuery',
      'PostgreSQL',
      'Azure Blob Storage',
      'Azure Key Vault',
      'YAML',
    ],
    architectureSteps: [
      { stage: 'Multi-Source Extract', detail: 'BigQuery, APIs, PostgreSQL & Azure Blob Storage' },
      { stage: 'YAML Ingestion', detail: 'Dagster pipelines migrate 25+ tables & 20M+ rows' },
      { stage: 'Staging Checks', detail: 'Null checks, timestamp standardization & deduplication' },
      { stage: 'Incremental dbt', detail: '10+ facts, dims & views (campaign, loyalty, SEO)' },
      { stage: 'Reliability Layer', detail: 'Unit-tested Azure credential helper with timeouts' },
    ],
    githubUrl: 'https://github.com/abhitej1216',
    repoNote: 'Enterprise migration built at Infosys; source code is proprietary. Link opens GitHub profile.',
  },
  {
    id: 'data-archival-platform',
    number: '02',
    title: 'Data Archival Platform',
    subtitle: 'Metadata-Driven PostgreSQL-to-S3 Purge & Automation Engine',
    company: 'Infosys',
    period: 'Nov 2024 – Present',
    category: 'Automation',
    accent: '#A78BFA',
    problem:
      'Production PostgreSQL databases accumulated 7+ TB of historical data, requiring brittle per-table archival scripts and 45-hour batch runs with risk of source/archive inconsistency on failure.',
    solution:
      'Designed a metadata-driven archival and purge framework that onboards new objects via configuration, added rollback safety and multithreaded retry logic on AWS ECS, and automated 110+ objects via FastAPI, Unix shell scripts, CAWA, and AutoSys.',
    metrics: [
      { label: 'Data Archived', value: '7+ TB', subtext: 'PostgreSQL → Amazon S3' },
      { label: 'Batch Speedup', value: '65%', subtext: '45 hrs reduced to 15 hrs' },
      { label: 'Objects Automated', value: '110+', subtext: 'database tables & objects' },
    ],
    highlights: [
      'Designed a metadata-driven archival and purge framework that onboards new database objects through configuration instead of new code.',
      'Archived and purged 7+ TB of PostgreSQL data to Amazon S3, with rollback on failure to keep source and archive consistent.',
      'Cut batch processing time by 65% (45 to 15 hours) through multithreading and retry logic; deployed on AWS ECS with GitHub Actions CI/CD.',
      'Automated archival of 110+ database objects by building FastAPI endpoints and calling them from Unix shell scripts, scheduled through CAWA and AutoSys, with SNS alerts and CloudWatch monitoring.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Amazon S3',
      'AWS ECS',
      'GitHub Actions',
      'Unix Shell',
      'CAWA',
      'AutoSys',
      'SNS',
      'CloudWatch',
    ],
    architectureSteps: [
      { stage: 'Metadata Config', detail: 'Configuration drives onboarding of 110+ objects' },
      { stage: 'Job Scheduling', detail: 'CAWA / AutoSys run Unix shell scripts calling FastAPI' },
      { stage: 'Parallel Extract', detail: 'Multithreaded workers with retry logic on AWS ECS' },
      { stage: 'Rollback Guard', detail: 'Archive to S3 & purge with failure rollback safety' },
      { stage: 'Observability', detail: 'SNS failure alerts & CloudWatch monitoring' },
    ],
    githubUrl: 'https://github.com/abhitej1216',
    repoNote: 'Enterprise platform built at Infosys; source code is proprietary. Link opens GitHub profile.',
  },
  {
    id: 'enterprise-data-platform',
    number: '03',
    title: 'Enterprise Data Platform',
    subtitle: '200+ Snowflake ELT Pipelines & Medallion Architecture',
    company: 'Infosys',
    period: 'Nov 2024 – Present',
    category: 'Data Platform',
    accent: '#34D399',
    problem:
      'High-volume enterprise feeds from Amazon S3, Oracle, and Fivetran required standardized historical tracking, scalable ingestion, and hands-off orchestration across daily reporting SLAs.',
    solution:
      'Delivered 200+ Snowflake ELT pipelines using Snowpipe and Medallion Architecture with SQL SCD Type 1 & Type 2 transformations, orchestrated via CAWA across multiple daily schedules.',
    metrics: [
      { label: 'ELT Pipelines', value: '200+', subtext: 'Snowflake & Snowpipe' },
      { label: 'Data Ingested', value: '25 TB', subtext: 'S3, Oracle & Fivetran' },
      { label: 'Manual Work Saved', value: '6+ hrs', subtext: 'daily effort eliminated' },
    ],
    highlights: [
      'Delivered 200+ Snowflake ELT pipelines using Snowpipe and Medallion Architecture to produce reporting-ready datasets.',
      'Ingested 25 TB of enterprise data from Amazon S3, Oracle, and Fivetran-managed sources.',
      'Implemented SCD Type 1 and Type 2 logic in SQL to maintain current and historical records.',
      'Orchestrated pipelines through CAWA across multiple daily schedules, eliminating 6+ hours of manual execution.',
    ],
    stack: [
      'Snowflake',
      'Snowpipe',
      'SQL',
      'Amazon S3',
      'Oracle',
      'Fivetran',
      'Medallion Architecture',
      'SCD Type 1/2',
      'CAWA',
    ],
    architectureSteps: [
      { stage: 'Multi-Source Feeds', detail: 'Amazon S3, Oracle & Fivetran-managed sources' },
      { stage: 'Snowpipe Ingest', detail: 'Loads 25 TB across 200+ Snowflake ELT pipelines' },
      { stage: 'Medallion SQL', detail: 'Bronze → Silver → Gold with SCD Type 1/2 logic' },
      { stage: 'CAWA Schedules', detail: 'Daily orchestration eliminates 6+ hrs manual work' },
    ],
    githubUrl: 'https://github.com/abhitej1216',
    repoNote: 'Enterprise platform built at Infosys; source code is proprietary. Link opens GitHub profile.',
  },
  {
    id: 'cloud-analytics-pipeline',
    number: '04',
    title: 'Cloud Analytics Pipeline',
    subtitle: 'Azure Data Factory, Databricks & PySpark Medallion Lakehouse',
    company: 'IBM',
    period: 'Jun 2024 – Oct 2024',
    category: 'Cloud Analytics',
    accent: '#F59E0B',
    problem:
      'Growing analytical workloads across 5 TB of historical data and ~7 GB daily increments suffered from inconsistent data quality checks and slow complex SQL joins impacting downstream reporting.',
    solution:
      'Engineered ETL/ELT pipelines with Azure Data Factory and Databricks (PySpark) on a governed Medallion Architecture, optimizing complex SQL and partition-join strategies across analytical layers.',
    metrics: [
      { label: 'Query Speed', value: '+40%', subtext: 'performance improvement' },
      { label: 'Data Volume', value: '5 TB', subtext: 'historical lakehouse' },
      { label: 'Daily Loads', value: '~7 GB', subtext: 'incremental ingestion' },
    ],
    highlights: [
      'Engineered ETL/ELT pipelines using Azure Data Factory and Databricks (PySpark), processing 5 TB of data and ~7 GB in daily incremental loads.',
      'Implemented a Medallion Architecture (Bronze/Silver/Gold) with data quality validation and governance across analytical layers.',
      'Improved query performance by 40% by optimizing complex SQL and partition-join strategies, reducing downstream reporting latency.',
    ],
    stack: [
      'Azure Data Factory',
      'Databricks',
      'PySpark',
      'Delta Lake',
      'SQL',
      'Medallion Architecture',
      'Data Governance',
    ],
    architectureSteps: [
      { stage: 'Ingestion', detail: 'Azure Data Factory orchestrates 5 TB + ~7 GB/day' },
      { stage: 'Transform', detail: 'Databricks PySpark jobs process raw records' },
      { stage: 'Governance', detail: 'Bronze/Silver/Gold quality checks & governance' },
      { stage: 'Optimization', detail: 'Partition-join tuning lifts SQL speed by 40%' },
    ],
    githubUrl: 'https://github.com/abhitej1216',
    repoNote: 'Enterprise pipeline built at IBM; source code is proprietary. Link opens GitHub profile.',
  },
];

export const TIMELINE: ExperienceItem[] = [
  {
    id: 'infosys',
    role: 'Data Engineer',
    company: 'Infosys',
    location: 'Noida, India',
    period: 'Nov 2024 – Present',
    type: 'work',
    summary:
      'Designing and delivering cloud data migrations, metadata-driven archival automation, and large-scale Snowflake ELT platforms across AWS and Azure.',
    projects: [
      {
        name: 'BigQuery to Snowflake Migration',
        tech: 'Dagster · Python · dbt · Azure',
        bullets: [
          'Migrated 25+ tables from BigQuery to Snowflake with Dagster and YAML-driven ingestion, staging quality checks, and deduplication.',
          'Delivered 18+ scheduled pipelines (APIs, PostgreSQL, Azure Blob Storage) moving 20M+ rows and saving ~2 hours per cycle.',
          'Built 10+ incremental dbt models and resolved intermittent Dagster timeouts with a centralized, unit-tested Azure credential helper.',
        ],
      },
      {
        name: 'Data Archival Platform',
        tech: 'Python · FastAPI · AWS ECS · S3',
        bullets: [
          'Designed a metadata-driven archival and purge framework onboarding new objects via configuration.',
          'Archived and purged 7+ TB of PostgreSQL data to S3 with rollback safety; cut batch time by 65% (45 to 15 hrs).',
          'Automated 110+ objects via FastAPI, Unix shell scripts, CAWA/AutoSys, SNS alerts, and CloudWatch monitoring.',
        ],
      },
      {
        name: 'Enterprise Data Platform',
        tech: 'Snowflake · Snowpipe · SQL · CAWA',
        bullets: [
          'Delivered 200+ Snowflake ELT pipelines using Snowpipe and Medallion Architecture, ingesting 25 TB from S3, Oracle, and Fivetran.',
          'Implemented SCD Type 1 and Type 2 SQL logic for current and historical record tracking.',
          'Orchestrated pipelines through CAWA across multiple daily schedules, eliminating 6+ hours of manual execution.',
        ],
      },
    ],
  },
  {
    id: 'ibm',
    role: 'Data Engineer',
    company: 'IBM',
    location: 'Bangalore, India',
    period: 'Jun 2024 – Oct 2024',
    type: 'work',
    summary:
      'Engineered governed Azure & Databricks lakehouse pipelines with PySpark, optimizing analytical SQL and partition-join performance.',
    projects: [
      {
        name: 'Cloud Analytics Pipeline',
        tech: 'Azure Data Factory · Databricks · PySpark',
        bullets: [
          'Processed 5 TB of data and ~7 GB in daily incremental loads via ADF and Databricks (PySpark).',
          'Implemented Medallion Architecture (Bronze/Silver/Gold) with data quality validation and governance.',
          'Improved query performance by 40% by optimizing complex SQL and partition-join strategies.',
        ],
      },
    ],
  },
  {
    id: 'education-kiet',
    role: 'Bachelor of Technology in Information Technology',
    company: 'KIET Group of Institutions, AKTU',
    location: 'Uttar Pradesh, India',
    period: '2019 – 2023',
    type: 'education',
    summary:
      'Undergraduate foundation in computer science, databases, distributed systems, and software engineering.',
    meta: 'CGPA: 7.73 / 10',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Databricks Certified Data Engineer Associate',
    issuer: 'Databricks',
    credentialUrl:
      'https://drive.google.com/file/d/161cwaNUIVZ7yb3opaCc7lZnc5AoyHubx/view?usp=sharing',
    focus: 'Delta Lake, PySpark ETL, Unity Catalog & Lakehouse Workflows',
  },
  {
    title: 'Databricks Certified Data Analyst Associate',
    issuer: 'Databricks',
    credentialUrl:
      'https://drive.google.com/file/d/1ciYFETmeiE4Dx1UBucs_sQSRDdUdpPo9/view',
    focus: 'Databricks SQL, Data Modeling, Query Optimization & Analytics',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'data-eng',
    title: 'Data Engineering',
    tagline: 'Cloud data migrations, ELT orchestration & incremental modeling',
    skills: [
      'ETL/ELT',
      'Data Modeling',
      'Snowflake',
      'Databricks',
      'Delta Lake',
      'dbt',
      'Dagster',
      'Azure Data Factory',
    ],
    accent: 'cyan',
    span: 'md:col-span-2 lg:col-span-7',
    statLabel: 'Pipelines Built',
    statValue: '200+ ELT',
  },
  {
    id: 'languages',
    title: 'Languages',
    tagline: 'Core scripting & distributed compute languages',
    skills: ['Python', 'SQL', 'PySpark', 'Unix Shell Scripting'],
    accent: 'emerald',
    span: 'md:col-span-1 lg:col-span-5',
    statLabel: 'Core Stack',
    statValue: '4 Languages',
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    tagline: 'Multi-cloud infrastructure on AWS & Azure with automated CI/CD',
    skills: [
      'AWS S3',
      'Lambda',
      'API Gateway',
      'ECS',
      'CloudWatch',
      'SNS',
      'Secrets Manager',
      'Azure Blob Storage',
      'Azure Key Vault',
      'GitHub Actions CI/CD',
    ],
    accent: 'violet',
    span: 'md:col-span-2 lg:col-span-7',
    statLabel: 'Cloud Platforms',
    statValue: 'AWS + Azure',
  },
  {
    id: 'apis',
    title: 'APIs & Databases',
    tagline: 'Data service endpoints & cloud/relational warehouses',
    skills: ['FastAPI', 'REST APIs', 'BigQuery', 'PostgreSQL', 'MySQL'],
    accent: 'amber',
    span: 'md:col-span-1 lg:col-span-5',
    statLabel: 'Data Stores',
    statValue: '3 Engines',
  },
];

export const ECOSYSTEM_TOOLS = [
  'Snowpipe',
  'Medallion Architecture',
  'SCD Type 1/2',
  'Oracle',
  'Fivetran',
  'CAWA',
  'AutoSys',
  'YAML Ingestion',
];
