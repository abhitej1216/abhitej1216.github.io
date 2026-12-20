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
  category: 'GenAI / RAG' | 'Data Platform' | 'Cloud Analytics' | 'Automation';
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
  roleLine: 'AI Data Engineer | RAG & Hybrid Search | Snowflake, Databricks | AWS',
  headline: 'Engineering production RAG systems and petabyte-ready data platforms.',
  aboutSummary:
    'AI Data Engineer with experience building production RAG systems (hybrid search, re-ranking) and large-scale Snowflake and Databricks data platforms on AWS and Azure. Databricks certified.',
  valueProp:
    'I architect high-precision hybrid search pipelines on AWS Bedrock alongside fault-tolerant Snowflake and Databricks platforms — turning massive enterprise corpora and raw multi-source feeds into reliable, query-ready intelligence.',
  location: 'Noida, India',
  phone: '+91-9027018900',
  email: 'abhijeetchauhan000@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abhijeet-chauhan1216',
  github: 'https://github.com/abhitej1216',
  resumePath: '/Abhijeet_Singh_Chauhan_Resume.pdf',
  currentRole: 'AI Data Engineer @ Infosys',
};

export const HERO_METRICS = [
  {
    value: '100,000',
    label: 'Documents Indexed',
    detail: '~50 GB hybrid RAG corpus',
  },
  {
    value: '+40%',
    label: 'Precision@5 Gain',
    detail: '500-question evaluation set',
  },
  {
    value: '200+',
    label: 'Snowflake Pipelines',
    detail: '25 TB ingested via Snowpipe',
  },
  {
    value: '65%',
    label: 'Faster Batch Archival',
    detail: '45 hrs reduced to 15 hrs',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'enterprise-rag-platform',
    number: '01',
    title: 'Enterprise RAG Platform',
    subtitle: 'Hybrid BM25 + Vector Retrieval & Serverless Inference',
    company: 'Infosys',
    period: 'Nov 2024 – Present',
    category: 'GenAI / RAG',
    accent: '#38BDF8',
    problem:
      'Searching across 100,000 heterogeneous enterprise documents (~50 GB of PDF, DOCX, and text) produced noisy retrieval results and high latency when relying on baseline semantic search alone.',
    solution:
      'Engineered a hybrid retrieval engine combining BM25 lexical search (OpenSearch) and dense vector embeddings (FAISS), layered with LangChain re-ranking and contextual filtering to narrow top-50 candidates to the top-5 grounded passages for AWS Bedrock.',
    metrics: [
      { label: 'Precision@5', value: '+40%', subtext: 'vs. baseline (500-Q eval)' },
      { label: 'Daily Traffic', value: '~5,000', subtext: 'queries/day · 20–30 concurrent' },
      { label: 'Latency', value: '2–4 s', subtext: 'end-to-end response' },
    ],
    highlights: [
      'Engineered an enterprise RAG system over 100,000 documents (~50 GB) of PDF, DOCX, and text using hybrid retrieval (BM25 + vector embeddings) with OpenSearch and FAISS.',
      'Raised Precision@5 by 40% over the baseline on a fixed 500-question evaluation set by adding LangChain re-ranking and contextual filtering, narrowing top-50 candidates to the 5 passed to the LLM.',
      'Developed FastAPI REST services on AWS Bedrock with query rewriting and multi-hop retrieval, serving ~5,000 queries/day to 20–30 concurrent users at 2–4 s end-to-end latency.',
      'Deployed serverless inference on AWS Lambda and API Gateway, using Secrets Manager and Parameter Store for configuration and prompt management and CloudWatch for monitoring.',
    ],
    stack: [
      'LangChain',
      'AWS Bedrock',
      'OpenSearch',
      'FAISS',
      'FastAPI',
      'AWS Lambda',
      'API Gateway',
      'Secrets Manager',
      'CloudWatch',
    ],
    architectureSteps: [
      { stage: 'Corpus Ingestion', detail: '100,000 PDF / DOCX / TXT docs (~50 GB)' },
      { stage: 'Hybrid Retrieval', detail: 'BM25 (OpenSearch) + Vector (FAISS) → Top 50' },
      { stage: 'Re-Ranking', detail: 'LangChain contextual filtering → Top 5' },
      { stage: 'Generation API', detail: 'FastAPI, query rewriting & multi-hop on Bedrock' },
      { stage: 'Serverless Ops', detail: 'Lambda, API Gateway, Parameter Store & CloudWatch' },
    ],
    githubUrl: 'https://github.com/abhitej1216',
    repoNote: 'Enterprise platform developed at Infosys; source code is proprietary. Link opens GitHub profile.',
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
      'Designed a configuration-driven archival and purge framework in Python (boto3, SQL connector) backed by metadata tables, enabling zero-code object onboarding, rollback safety, multi-threaded execution, and automated CAWA/AutoSys scheduling.',
    metrics: [
      { label: 'Data Archived', value: '7+ TB', subtext: 'PostgreSQL → Amazon S3' },
      { label: 'Batch Speedup', value: '65%', subtext: '45 hrs reduced to 15 hrs' },
      { label: 'Objects Automated', value: '110+', subtext: 'database tables & objects' },
    ],
    highlights: [
      'Designed a metadata-driven archival and purge framework in Python (boto3, SQL connector) where metadata tables define objects to archive — onboarding new objects via configuration instead of new code.',
      'Archived and purged 7+ TB of historical PostgreSQL data to Amazon S3, freeing up source storage with rollback handling on failure to guarantee source-archive consistency.',
      'Cut batch processing time by 65% (45 hrs to 15 hrs) through multi-threaded execution and retry logic; deployed on AWS ECS with GitHub Actions CI/CD.',
      'Automated archival of 110+ database objects via CAWA and AutoSys job scheduling and shell scripts, with FastAPI endpoints, SNS failure alerts, and CloudWatch monitoring and audit trails.',
    ],
    stack: [
      'Python',
      'boto3',
      'FastAPI',
      'PostgreSQL',
      'Amazon S3',
      'AWS ECS',
      'GitHub Actions',
      'CAWA',
      'AutoSys',
      'SNS',
      'CloudWatch',
    ],
    architectureSteps: [
      { stage: 'Metadata Registry', detail: 'Config tables define 110+ objects & retention rules' },
      { stage: 'Scheduler Trigger', detail: 'CAWA / AutoSys & shell scripts invoke jobs' },
      { stage: 'Parallel Extract', detail: 'Multi-threaded Python workers on AWS ECS' },
      { stage: 'Transactional Purge', detail: 'Write to S3 with rollback guard on failure' },
      { stage: 'Observability', detail: 'FastAPI status endpoints, SNS alerts & CloudWatch' },
    ],
    githubUrl: 'https://github.com/abhitej1216',
    repoNote: 'Enterprise platform developed at Infosys; source code is proprietary. Link opens GitHub profile.',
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
      'Delivered 200+ parameterized Snowflake ELT pipelines using Snowpipe and a Bronze/Silver/Gold Medallion Architecture with SQL SCD Type 1 & Type 2 transformations, orchestrated across multiple daily CAWA schedules.',
    metrics: [
      { label: 'ELT Pipelines', value: '200+', subtext: 'Snowflake & Snowpipe' },
      { label: 'Data Ingested', value: '25 TB', subtext: 'S3, Oracle & Fivetran' },
      { label: 'Manual Work Saved', value: '6+ hrs', subtext: 'daily effort eliminated' },
    ],
    highlights: [
      'Delivered 200+ Snowflake ELT pipelines loading data from Amazon S3 via Snowpipe to power enterprise business reporting.',
      'Promoted data through a Medallion Architecture (Bronze/Silver/Gold) using SQL-based transformations to produce reporting-ready datasets.',
      'Ingested 25 TB of enterprise data into Snowflake from Amazon S3, Oracle, and Fivetran-managed sources.',
      'Implemented SCD Type 1 and Type 2 logic in SQL within pipeline transformations to preserve current and historical records.',
      'Orchestrated all pipelines through CAWA invoking a shared parameterized framework across multiple daily schedules (12 AM, 6 AM, 4 PM), eliminating 6+ hours of manual execution.',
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
      { stage: 'Automated Ingest', detail: 'Snowpipe loads 25 TB across 200+ ELT pipelines' },
      { stage: 'Bronze → Silver', detail: 'SQL cleansing, validation & SCD Type 1/2 logic' },
      { stage: 'Gold Layer', detail: 'Reporting-ready dimensional models' },
      { stage: 'CAWA Schedules', detail: 'Shared parameterized runner at 12 AM, 6 AM & 4 PM' },
    ],
    githubUrl: 'https://github.com/abhitej1216',
    repoNote: 'Enterprise platform developed at Infosys; source code is proprietary. Link opens GitHub profile.',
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
      'Built unified ETL/ELT pipelines with Azure Data Factory and Databricks (PySpark) on a governed Medallion Architecture, optimizing partition-join strategies and SQL execution plans across analytical layers.',
    metrics: [
      { label: 'Query Speed', value: '+40%', subtext: 'performance improvement' },
      { label: 'Data Volume', value: '5 TB', subtext: 'historical lakehouse' },
      { label: 'Daily Loads', value: '~7 GB', subtext: 'incremental ingestion' },
    ],
    highlights: [
      'Built ETL/ELT pipelines with Azure Data Factory and Databricks (PySpark), processing 5 TB of data plus ~7 GB of daily incremental loads.',
      'Established a unified Medallion Architecture (Bronze/Silver/Gold) framework with data quality validation and governance across analytical layers.',
      'Optimized complex SQL queries and partition-join strategies, improving query performance by 40% and reducing downstream reporting latency.',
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
      { stage: 'Governance', detail: 'Unified Bronze/Silver/Gold quality checks' },
      { stage: 'Optimization', detail: 'Partition-join tuning lifts SQL speed by 40%' },
    ],
    githubUrl: 'https://github.com/abhitej1216',
    repoNote: 'Enterprise pipeline developed at IBM; source code is proprietary. Link opens GitHub profile.',
  },
];

export const TIMELINE: ExperienceItem[] = [
  {
    id: 'infosys',
    role: 'AI Data Engineer',
    company: 'Infosys',
    location: 'Noida, India',
    period: 'Nov 2024 – Present',
    type: 'work',
    summary:
      'Leading architecture and delivery of enterprise GenAI RAG search systems, metadata-driven AWS archival automation, and large-scale Snowflake ELT platforms.',
    projects: [
      {
        name: 'Enterprise RAG Platform',
        tech: 'LangChain · AWS Bedrock · FAISS · OpenSearch',
        bullets: [
          'Indexed 100,000 documents (~50 GB) using hybrid BM25 + vector retrieval across OpenSearch and FAISS.',
          'Raised Precision@5 by 40% (500-Q eval set) via LangChain re-ranking from top-50 to top-5.',
          'Served ~5,000 queries/day at 2–4 s latency via FastAPI, AWS Bedrock, Lambda & API Gateway.',
        ],
      },
      {
        name: 'Data Archival Platform',
        tech: 'Python · FastAPI · AWS ECS · S3',
        bullets: [
          'Built metadata-driven PostgreSQL-to-S3 archival engine handling 7+ TB with rollback safety.',
          'Cut batch time by 65% (45 hrs → 15 hrs) using multi-threading, deployed with GitHub Actions CI/CD.',
          'Automated 110+ database objects via CAWA/AutoSys with SNS alerts and CloudWatch audit trails.',
        ],
      },
      {
        name: 'Enterprise Data Platform',
        tech: 'Snowflake · Snowpipe · SQL · CAWA',
        bullets: [
          'Delivered 200+ Snowflake ELT pipelines ingesting 25 TB from S3, Oracle, and Fivetran.',
          'Implemented Medallion Architecture (Bronze/Silver/Gold) with SCD Type 1 & Type 2 SQL logic.',
          'Eliminated 6+ hours of manual daily execution across 12 AM, 6 AM, and 4 PM CAWA schedules.',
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
      'Built governed Azure & Databricks lakehouse pipelines with PySpark, optimizing analytical SQL and partition-join performance.',
    projects: [
      {
        name: 'Cloud Analytics Pipeline',
        tech: 'Azure Data Factory · Databricks · PySpark',
        bullets: [
          'Processed 5 TB of historical data plus ~7 GB daily incremental loads via ADF and Databricks.',
          'Established unified Medallion Architecture with data quality validation and governance.',
          'Improved complex SQL query performance by 40% through partition-join optimization.',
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
    id: 'genai',
    title: 'GenAI / LLM & Search',
    tagline: 'Production retrieval pipelines, hybrid ranking & serverless inference',
    skills: [
      'RAG',
      'Hybrid Search (BM25 + Vector)',
      'Re-ranking',
      'LangChain',
      'AWS Bedrock',
      'FAISS',
      'OpenSearch',
    ],
    accent: 'cyan',
    span: 'md:col-span-2 lg:col-span-7',
    statLabel: 'Eval Lift',
    statValue: '+40% P@5',
  },
  {
    id: 'languages',
    title: 'Languages',
    tagline: 'Core engineering stack for distributed compute & analytics',
    skills: ['Python', 'SQL', 'PySpark'],
    accent: 'emerald',
    span: 'md:col-span-1 lg:col-span-5',
    statLabel: 'Core Stack',
    statValue: '3 Languages',
  },
  {
    id: 'data-eng',
    title: 'Data Engineering',
    tagline: 'Scalable Medallion architectures, warehousing & historical modeling',
    skills: [
      'ETL/ELT',
      'Medallion Architecture',
      'SCD Type 1/2',
      'Data Modeling',
      'Snowflake',
      'Databricks',
      'Delta Lake',
      'Azure Data Factory',
    ],
    accent: 'violet',
    span: 'md:col-span-2 lg:col-span-6',
    statLabel: 'Pipelines Built',
    statValue: '200+ ELT',
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    tagline: 'Event-driven AWS serverless, containers & automated CI/CD',
    skills: [
      'AWS S3',
      'Lambda',
      'API Gateway',
      'ECS',
      'CloudWatch',
      'SNS',
      'Secrets Manager',
      'Azure',
      'GitHub Actions CI/CD',
    ],
    accent: 'sky',
    span: 'md:col-span-1 lg:col-span-6',
    statLabel: 'Cloud Ops',
    statValue: 'AWS + Azure',
  },
  {
    id: 'apis',
    title: 'APIs & Databases',
    tagline: 'Low-latency service layers & relational persistence',
    skills: ['FastAPI', 'REST APIs', 'PostgreSQL', 'MySQL'],
    accent: 'amber',
    span: 'md:col-span-2 lg:col-span-12',
    statLabel: 'Serving Layer',
    statValue: '2–4 s SLA',
  },
];

export const ECOSYSTEM_TOOLS = [
  'Snowpipe',
  'boto3',
  'Parameter Store',
  'Fivetran',
  'Oracle',
  'CAWA',
  'AutoSys',
  'Shell Scripting',
];
