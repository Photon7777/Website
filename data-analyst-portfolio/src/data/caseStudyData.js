export const projectDetails = {
  "erp-cdc-lakehouse": {
    discipline: "Data engineering / Databricks",
    focus: ["engineering", "analytics"],
    role: "Pipeline design and validation",
    context: "Independent project / December 2026",
    resultTitle: "Every full replay matched the answer key.",
    ownership:
      "I designed the pipeline, fault scenarios, answer key, and controls. Claude Code wrote most of the implementation. I made the go/no-go decisions and checked the outputs against the answer key.",
    decisions: [
      {
        title: "Reconcile every drop",
        text: "Bronze uses Auto Loader with checkpoints and schema evolution. Each drop's counts and totals are checked against its manifest. The landing script accepts expected filenames and reports skipped copies.",
      },
      {
        title: "Make replays safe",
        text: "Silver keeps one change per key, applies only newer sequences, and retains deletes as tombstones. Lakeflow AUTO CDC generated 343 history versions for 320 customers.",
      },
      {
        title: "Validate point-in-time reporting",
        text: "Gold uses order-date exchange rates and customer segments. A 0.02 per-row tolerance handles rounding, with an exact check on aggregate totals.",
      },
      {
        title: "Stop on unexplained failures",
        text: "Each check logs PASS, WARN, or FAIL with a run ID. FAIL stops the Databricks Job. An Asset Bundle defines the Job and pipeline, and GitHub Actions runs 11 generator and answer-key tests.",
      },
    ],
    validation:
      "All 11 loads succeeded. Silver passed all 24 answer-key checks and Gold passed all nine, including all 27 quarter-segment revenue rows. All five out-of-order updates resolved correctly, and replaying a drop changed zero rows.",
    limits:
      "The project uses synthetic SAP-style data and Databricks Free Edition. Access grants are defined in the repo and require a workspace with groups. The customer-name mask function works in the demo.",
    evidenceUrl: "https://github.com/Photon7777/erp-cdc-lakehouse",
    evidenceLabel: "Source, replay scripts, and validation",
  },
  retailiq: {
    discipline: "Analytics engineering / Data engineering",
    focus: ["analysis", "analytics", "engineering", "ai"],
    role: "Original build and migration validation",
    context: "Independent project / Public Kaggle data",
    resultTitle: "A retail platform with a tested migration.",
    ownership:
      "I built the original platform. For the Databricks migration, Claude Code wrote most of the implementation. I designed the reconciliation controls and checked the results against the pre-migration baseline.",
    decisions: [
      {
        title: "Keep forecasting evaluation time-based",
        text: "Hold out the final 20% of weeks by date to prevent future weeks from leaking into training.",
      },
      {
        title: "Separate the deployed stack from the migration",
        text: "The Cloud Run demo reads Snowflake marts using key-pair authentication via Secret Manager. On a separate branch, Auto Loader lands data in Bronze, a deduplicated Silver layer feeds dbt on Delta, and Unity Catalog organizes the warehouse.",
      },
      {
        title: "Gate the migration on reconciliation",
        text: "The migration checks counts, row hashes, and sales for 135 store-year groups. This surfaced a 32-bit float precision loss and an off-by-one day-of-week issue.",
      },
    ],
    validation:
      "The Random Forest forecast recorded 12.9% weighted absolute percentage error (WAPE) on an 84K-row time-based holdout. The migration passed 83 of 83 dbt models and tests. Duplicate delivery landed 843,140 Bronze rows and retained exactly 421,570 in Silver and Gold. A seeded bad input triggered four failures and stopped the Job.",
    limits:
      "The Databricks migration is in an open pull request. The public demo uses the original Snowflake stack. Inventory and weather enrichment include synthetic data.",
    evidenceUrl:
      "https://github.com/Photon7777/retailiq-demand-intelligence/pull/1",
    evidenceLabel: "Databricks migration pull request",
  },
  "ems-command": {
    discipline: "Applied AI / Cloud engineering",
    focus: ["ai", "engineering"],
    role: "Sole contributor to the Azure build",
    context: "Microsoft-sponsored UMD Smith capstone / Five-person team",
    resultTitle: "From a local prototype to a tested Azure deployment.",
    ownership:
      "I built the React and Vite prototype, the local FastAPI MVP with SQLite, Ollama, and Whisper, and the Azure version across eight phases. The team co-developed the requirements, 13-entity data model, data-flow diagram, CRUD matrix, and five-agent architecture.",
    decisions: [
      {
        title: "Keep approvals in human hands",
        text: "Reviewers verify the transcript and proposed intake fields against source evidence. The language model drafts and explains. Deterministic rules rank eligible synthetic facilities, and users approve the destination and handoff.",
      },
      {
        title: "Deploy infrastructure as code",
        text: "Bicep defines Azure Container Apps, Azure SQL, Container Registry, managed identity, Application Insights, and Log Analytics. GitHub Actions runs tests, lint, and a what-if check before deploys.",
      },
      {
        title: "Keep the development environment affordable",
        text: "Managed identity handles passwordless SQL access. Closing idle connections helps the database auto-pause, containers can scale to zero, and log ingestion is capped.",
      },
    ],
    screenshots: [
      {
        src: "/project-images/ems-command-facilities.webp",
        alt: "Ranked synthetic facility choices with eligibility details and a destination approval rationale field",
        caption: "Facility selection and approval rationale",
      },
      {
        src: "/project-images/ems-command-handoff.webp",
        alt: "Approved synthetic SBAR handoff with Situation, Background, Assessment, and Recommendation sections",
        caption: "Four-part SBAR handoff",
      },
      {
        src: "/project-images/ems-command-administration.webp",
        alt: "Administrator workspace with synthetic case counts, facility status, and cases needing attention",
        caption: "Administrator case oversight",
      },
    ],
    validation:
      "The project passed 41 backend and 12 frontend tests. Synthetic walkthroughs covered the path from a narrative to a reviewed intake, destination approval, and simulated SBAR handoff.",
    limits:
      "The development environment uses fictional cases and facilities. Clinical use, HIPAA compliance, and production integrations are outside its scope. The Azure endpoint is currently unavailable.",
  },
  "forensic-analytics-dashboard": {
    discipline: "Data analysis / Forensic testing",
    focus: ["analysis"],
    role: "App development and forensic testing",
    context: "EY x UMD Swindle in the Age of AI / Stage 2",
    resultTitle: "Explainable flags for investigation.",
    ownership:
      "I built the forensic app. The competition analysis and presentation were team work. Best Data Scientist recognized my individual contribution.",
    decisions: [
      {
        title: "Test chronology and consistency",
        text: "Look for employee activity before hire dates, sales before product release, and inconsistent invoices and transactions.",
      },
      {
        title: "Use complementary statistical checks",
        text: "Apply z-scores for workload outliers, interquartile range and a 95th-percentile threshold for discounts, and Benford-style digit diagnostics.",
      },
      {
        title: "Make flags reviewable",
        text: "Combine checks in a weighted invoice risk score with drilldowns by invoice, employee, product, and customer.",
      },
    ],
    validation:
      "The app flagged timing violations in 45.2% of invoices and pre-release sales in 818 of 4,673 line items. These figures are outputs from the EY-supplied dataset.",
    limits:
      "Flags indicate records for investigation. A fraud determination requires additional evidence.",
    evidenceUrl: "https://github.com/Photon7777/EY_APP",
    evidenceLabel: "Investigation logic and source",
  },
  "north-peak-coffee": {
    discipline: "Data analysis / Tableau storytelling",
    focus: ["analysis"],
    role: "Analysis and dashboard design",
    context: "BUDT 705 Data Visualization for Business / Fall 2026",
    resultTitle: "Two independent estimates converged on 23 openings a year.",
    ownership:
      "I led the analysis and design decisions, used AI assistants to help build and debug the workbook, and verified the dashboard figures against the raw data.",
    decisions: [
      {
        title: "Compare new and mature stores",
        text: "New stores drove 99% of ten-year growth. Older stores grew 3.3% over ten years, and chain growth fell to 1.4% when openings stopped in 2025.",
      },
      {
        title: "Separate demand from pricing",
        text: "Stores grew quickly in year two and then flattened. Orders per store barely moved while prices rose.",
      },
      {
        title: "Size a plan and test the range",
        text: "The openings needed to restore 4.2% growth and the 2016 to 2024 average pace both pointed to about 23 a year. Sensitivity runs ranged from 17 to 32. Small-city drive-thrus ranked first, where 70% beat the chain median.",
      },
    ],
    validation:
      "I rebuilt an 11-view draft into three dashboards after two rounds of instructor feedback and rechecked all 85 dashboard figures against the raw data.",
    limits:
      "North Peak Coffee is fictional. The dataset has no cost or rent data, so the recommendation addresses revenue potential. Payback remains unmeasured.",
  },
  "nexgen-agentic-platform": {
    discipline: "Applied AI / Agentic planning",
    focus: ["ai"],
    role: "Technical lead / Four-person team",
    context: "2025 Agentic AI Case Competition",
    resultTitle:
      "A syllabus-to-calendar workflow that earned Honorable Mention.",
    decisions: [
      {
        title: "Prioritize assignments",
        text: "Validate syllabus and assignment inputs, then prioritize tasks by workload and time remaining.",
      },
      {
        title: "Give the agent explicit tools",
        text: "A LangChain zero-shot agent uses custom tools, OpenAI generation, and conversation memory for planning, summaries, quizzes, and flashcards.",
      },
      {
        title: "Connect the plan to the calendar",
        text: "The Google Calendar API finds free time and schedules study blocks. The Streamlit interface brings planning and progress tracking together.",
      },
    ],
    validation:
      "The four-person team delivered the planning app and received Honorable Mention at the competition.",
    limits:
      "Study plans depend on the assignments and calendar data available to the app. Generated study materials benefit from student review.",
    evidenceUrl: "https://github.com/Photon7777/NexGen_Deploy",
    evidenceLabel: "Agent tools and source",
  },
  mixalyzer: {
    discipline: "Marketing analytics / Applied AI",
    focus: ["analysis", "ai"],
    role: "Modeling & application development",
    context: "Marketing decision-support product",
    resultTitle: "A planning workflow with evidence behind it.",
    decisions: [
      {
        title: "Model carryover and saturation",
        text: "Ridge marketing mix modeling combines adstock, saturation-style spend features, trend, seasonality, and optional external controls.",
      },
      {
        title: "Compare before recommending",
        text: "Average and seasonal baselines, holdout MAPE, and confidence ranges inform whether a recommendation is appropriate for planning.",
      },
      {
        title: "Ground the narrative",
        text: "Optional OpenAI recommendations consume the evidence workbook and model outputs. Without an API key, a deterministic brief remains available.",
      },
    ],
    validation:
      "Model trust depends on baseline comparison and the user's MAPE target. The repository includes tests for the modeling workflow and a responsible AI review for data quality, privacy, and over-automation.",
    limits:
      "The live app opens with sample data. Scenario outputs are model estimates, not realized marketing returns or proof of causality. The Bayesian option is lightweight regression; experiment calibration is a future improvement.",
    evidenceUrl:
      "https://github.com/Photon7777/marketing-mix-optimizer#model-evaluation",
    evidenceLabel: "Model evaluation & methodology",
  },
};

const sourceRoot =
  "https://github.com/Photon7777/retailiq-demand-intelligence/blob/abf2eb512c9d905d0c43382ce60b0764914b1009/";
export const pipelineStages = [
  {
    id: "ingest",
    label: "Ingest",
    tool: "Python / Snowflake",
    title: "Give incoming data a contract.",
    description:
      "The CSV loader normalizes source columns, validates required fields, and adds provenance before loading Snowflake RAW tables.",
    output: "RAW.SALES with SOURCE_FILE and LOADED_AT provenance",
    file: "src/ingestion/load_to_snowflake.py",
    language: "Python",
    code: "df = pd.read_csv(file_path)\ndf.columns = [normalize_column_name(column) for column in df.columns]\n\nmissing_columns = [column for column in table_config.expected_columns if column not in df.columns]",
  },
  {
    id: "model",
    label: "Model",
    tool: "dbt / SQL",
    title: "Make the business data explicit.",
    description:
      "The staging model establishes field names and types. A fact model then references staging, keeping the dependency visible to dbt.",
    output: "Typed store, department, date, sales, and holiday fields",
    file: "dbt_retailiq/models/staging/stg_sales.sql",
    language: "SQL",
    code: "with source as (\n    select * from {{ source('raw', 'sales') }}\n)\n\nselect\n    store::number as store_id,\n    dept::number as dept_id,\n    date::date as sales_date,\n    weekly_sales::float as weekly_sales,\n    is_holiday::boolean as is_holiday,\n    source_file,\n    loaded_at\nfrom source",
  },
  {
    id: "validate",
    label: "Validate",
    tool: "dbt tests",
    title: "Test relationships, not just row counts.",
    description:
      "Model tests check that sales records carry a store key and that each key maps to the store dimension.",
    output: "A declared non-null check and store relationship test",
    file: "dbt_retailiq/models/schema.yml",
    language: "YAML",
    code: "  - name: fact_sales\n    description: Weekly sales fact table.\n    columns:\n      - name: store_id\n        tests:\n          - not_null\n          - relationships:\n              to: ref('dim_store')\n              field: store_id",
  },
  {
    id: "serve",
    label: "Serve",
    tool: "Streamlit / Cloud Run",
    title: "Turn the mart into a useful product.",
    description:
      "The executive view loads KPI, sales-trend, and store-performance data through shared Snowflake queries before rendering charts.",
    output: "Executive metrics, weekly sales trend, and store performance",
    file: "app/pages/1_Executive_Overview.py",
    language: "Python",
    code: "metrics = load_data(fetch_executive_metrics, config)\ntrend = load_data(fetch_sales_trend, config)\nstore_sales = load_data(fetch_store_sales, config)",
  },
].map((stage) => ({ ...stage, source: sourceRoot + stage.file }));
