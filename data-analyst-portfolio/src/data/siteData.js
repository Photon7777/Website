export const siteData = {
  name: "Sai Praneeth Kathi Moksha Gnana",
  displayName: "Sai Praneeth",
  targetRoleTitles: ["Data Analyst", "Analytics Engineer", "Data Engineer"],
  location: "College Park, MD",
  availability: "Open to full-time data roles from January 2027.",
  email: "saipraneeth.kmg@gmail.com",
  linkedin: "https://www.linkedin.com/in/sai-praneeth-kmg",
  github: "https://github.com/Photon7777",
  profileImage: "/profile-photo.webp",
  heroLead:
    "I turn messy source data into tested pipelines, trusted data models, and dashboards people act on. Recent work includes a change-data lakehouse on Databricks, a retail demand platform with a Databricks migration, and an Azure app that keeps a person in charge of every AI draft.",
  metrics: [
    {
      label: "Business Impact",
      value: "$20M",
      detail:
        "Potential growth opportunity identified at Mathco across 6+ retail segments",
    },
    {
      label: "Data Quality",
      value: "60%",
      detail:
        "Fewer recurring pipeline errors after building a validation layer",
    },
    {
      label: "Reporting Turnaround",
      value: "6 hours",
      detail:
        "Reporting turnaround, down from 2 days after automating the nightly refresh",
    },
  ],
  summary: [
    "I started in electronics engineering and moved into data because the work I liked most was programming, statistics, and machine learning. At Mathco, I turned feeds from 20+ vendors for a Fortune 1 retail client into one clean schema, caught data problems before they reached reports, and automated the nightly refresh.",
    "At UMD Smith, I took EMS Command from a laptop prototype to an Azure deployment for a Microsoft-sponsored capstone. I also built RetailIQ, designed an ERP change-data lakehouse on Databricks, teach as a graduate TA for AI and Smart Agents, and work in the Smith Behavioral Lab.",
  ],
  buildApproach:
    "I use Claude Code and Codex to develop faster. I design the system, make the technical decisions, and check the results against an independent answer key, a pre-migration baseline, or the raw data.",
  education: [
    {
      school: "University of Maryland, Robert H. Smith School of Business",
      degree:
        "Master of Science, Information Systems and Artificial Intelligence",
      date: "Dec 2026",
      location: "College Park, MD",
      gpa: "3.59/4.00",
      coursework:
        "Database Management Systems, Data Analysis in Python, Data Analytics, Enterprise Cloud Computing and Big Data, Data Models and Decisions Using R, Business Process Analysis, Designing AI Systems, Data Visualization for Business",
    },
    {
      school: "Dayananda Sagar University",
      degree:
        "Bachelor of Technology, Electronics and Communication Engineering",
      date: "Oct 2023",
      location: "Bengaluru, India",
    },
  ],
  quickFacts: [
    "MS, Information Systems and Artificial Intelligence, UMD Smith (Dec 2026)",
    "Data Analyst, Mathco (2024 to 2025)",
    "AI and Data Analytics Consultant, Microsoft-Sponsored UMD Smith Capstone",
    "Graduate Teaching Assistant, AI and Smart Agents",
    "Research Assistant, Smith Behavioral Lab",
  ],
  targetRoles: [
    {
      title: "Data Analyst",
      summary:
        "KPI reporting, dashboards, and stakeholder-ready analysis from large, messy datasets.",
      evidence:
        "Identified about $20M in potential growth opportunity across 6+ retail segments, reviewed with the client's Data Science and Decisions team. Cut reporting turnaround from 2 days to 6 hours.",
      tools: ["SQL", "Python", "BigQuery", "Tableau", "Excel"],
    },
    {
      title: "Analytics Engineer",
      summary:
        "Trusted data layers with dbt models, tests, reconciliation, and documented business logic.",
      evidence:
        "Rebuilt RetailIQ's dbt staging and marts on a Databricks migration branch, with 83 of 83 models and tests passing and 72 reconciliation checks per run.",
      tools: ["dbt", "Snowflake", "Databricks", "SQL", "Data quality"],
    },
    {
      title: "Data Engineer",
      summary:
        "Ingestion, change data capture, orchestration, and cloud infrastructure as code.",
      evidence:
        "Replayed 56K ERP changes across 11 loads with zero failed runs. For EMS Command, defined Azure SQL and Container Apps infrastructure in Bicep.",
      tools: ["Databricks", "Delta Lake", "Airflow", "Kafka", "Azure", "Bicep"],
    },
  ],
  resumeVariants: [
    {
      title: "Data Analyst Resume",
      url: "/Resume_Sai_Praneeth_Kathi_Moksha_Gnana_Data_Analyst.pdf",
      description:
        "Best for BI, KPI reporting, SQL analysis, Tableau, and stakeholder insight roles.",
      tags: ["SQL", "Tableau", "BigQuery", "Excel"],
    },
    {
      title: "Analytics Engineer Resume",
      url: "/Resume_Sai_Praneeth_Kathi_Moksha_Gnana_Analytics_Engineer.pdf",
      description:
        "Best for dbt, Snowflake, Databricks, data modeling, quality tests, governed marts, and analytics infrastructure roles.",
      tags: ["dbt", "Snowflake", "SQL models", "Data quality"],
    },
    {
      title: "Data Engineer Resume",
      url: "/Resume_Sai_Praneeth_Kathi_Moksha_Gnana_Data_Engineer.pdf",
      description:
        "Best for pipeline, orchestration, ingestion, Databricks, Airflow, Azure, and cloud data roles.",
      tags: ["Airflow", "Kafka", "Docker", "Pipelines"],
    },
  ],

  skillMatrix: [
    {
      title: "Data Analysis & BI",
      focus: "analysis",
      items: ["SQL", "Python", "BigQuery", "Tableau", "Excel", "Power Query"],
    },
    {
      title: "Analytics Engineering",
      focus: "analytics",
      items: [
        "dbt",
        "Snowflake",
        "Databricks",
        "Data Modeling",
        "Reconciliation",
      ],
    },
    {
      title: "Data Engineering & Cloud",
      focus: "engineering",
      items: [
        "Delta Lake",
        "Auto Loader",
        "Change Data Capture",
        "Airflow",
        "Kafka",
        "Azure",
        "Bicep",
      ],
    },
    {
      title: "Applied AI & ML",
      focus: "ai",
      items: [
        "scikit-learn",
        "LangChain",
        "OpenAI API",
        "Azure OpenAI",
        "Azure AI Speech",
        "Human review of AI drafts",
      ],
    },
  ],
  skills: {
    "Languages & Application Development": [
      "SQL",
      "Python",
      "R",
      "TypeScript",
      "JavaScript",
      "React",
      "FastAPI",
      "SQLAlchemy",
      "Node.js",
    ],
    "Warehouses & Lakehouses": [
      "Google BigQuery",
      "Snowflake",
      "Databricks (Delta Lake, Unity Catalog)",
      "Azure SQL",
      "SQLite",
      "MongoDB",
    ],
    "Data Engineering": [
      "dbt",
      "Airflow",
      "Kafka",
      "Auto Loader",
      "Lakeflow Declarative Pipelines",
      "Change Data Capture",
      "SCD Type 2",
      "ELT",
      "Data Modeling",
      "Data Validation and Reconciliation",
    ],
    "BI & Visualization": [
      "Tableau",
      "Tableau Public",
      "Excel",
      "Power Query",
      "Streamlit",
      "Plotly",
    ],
    "Analysis & ML": [
      "pandas",
      "scikit-learn",
      "Random Forest",
      "XGBoost",
      "PySpark",
      "Time-series Forecasting",
      "Statistical Outlier Tests",
    ],
    "Applied AI": [
      "Azure OpenAI",
      "Azure AI Speech",
      "OpenAI API",
      "LangChain",
      "Ollama",
      "Whisper",
      "Human-in-the-loop Design",
    ],
    "Cloud & DevOps": [
      "Azure (Container Apps, Container Registry, managed identity, Application Insights, Log Analytics)",
      "Bicep",
      "GCP (Cloud Run, Cloud Storage, Secret Manager)",
      "Docker",
      "GitHub Actions",
      "Databricks Asset Bundles and Jobs",
      "Git",
    ],
    "Ways of Working": [
      "Claude Code",
      "Codex",
      "JIRA",
      "Confluence",
      "Code Review",
      "Technical Documentation",
      "Stakeholder Communication",
    ],
    "Soft Skills": [
      "Team Leadership",
      "Technical Mentoring",
      "Cross-functional Collaboration",
      "Stakeholder Communication",
      "Test Planning",
    ],
  },
  experience: [
    {
      company: "University of Maryland, Robert H. Smith School of Business",
      role: "Research Assistant, Smith Behavioral Lab",
      location: "College Park, MD",
      period: "Sep 2026 - Present",
      bullets: [
        "Run behavioral studies and survey experiments for faculty, collecting structured data from undergraduate participants.",
        "Monitor sessions for protocol adherence and data completeness so analysis starts from clean input.",
        "Coordinate participant logistics and study documentation, and escalate issues before they affect study quality.",
      ],
      tools: [
        "Research Operations",
        "Data Collection",
        "Data Quality",
        "Documentation",
      ],
    },
    {
      company: "University of Maryland, Robert H. Smith School of Business",
      role: "Graduate Teaching Assistant, BMSO 758L: AI and Smart Agents",
      location: "College Park, MD",
      period: "Jun 2026 - Present",
      bullets: [
        "Support graduate students on Python assignments covering text preprocessing, sentence-transformer embeddings, retrieval-augmented generation (RAG), and multi-agent workflows.",
        "Review, debug, and grade code using LangChain, OpenAI and Anthropic APIs, pandas, and scikit-learn. Check correctness and reproducibility in Jupyter and Colab.",
        "Run weekly office hours and manage announcements, Canvas assignment settings, and submission and late policies.",
      ],
      tools: ["Python", "LLM APIs", "LangChain", "Code Review", "Mentoring"],
    },
    {
      company: "Microsoft-Sponsored UMD Smith Capstone",
      role: "AI and Data Analytics Consultant",
      caseStudyLink: {
        href: "/projects/ems-command",
        label: "EMS Command case study",
      },
      location: "College Park, MD",
      period: "Jan 2026 - Present",
      bullets: [
        "Built the Azure version of EMS Command as the sole contributor to that build, across eight phases and PRs #7 to #33. Used React and TypeScript, FastAPI and SQLAlchemy, Azure SQL, Azure OpenAI, and Azure AI Speech.",
        "Defined the environment in Bicep and deployed through GitHub Actions with tests, linting, and a what-if check. The project passed 41 backend and 12 frontend tests.",
        "Kept AI output editable until human approval and used deterministic rules for destination scoring.",
        "Co-developed the team's data model, data-flow diagram, and CRUD matrix for 13 core entities across four workflow stages.",
        "Configured passwordless managed-identity access, database auto-pause after 60 minutes idle, and containers that scale between zero and one replica.",
      ],
      tools: [
        "React",
        "TypeScript",
        "FastAPI",
        "Azure SQL",
        "Azure OpenAI",
        "Azure AI Speech",
        "Bicep",
        "GitHub Actions",
      ],
    },
    {
      company: "Impact Consulting Fellowship, University of Maryland",
      role: "Consulting Team Lead, HadtobeHere",
      location: "College Park, MD",
      period: "Jun 2026 - Aug 2026",
      bullets: [
        "Led a four-person team answering go-to-market questions for a higher-education event and community platform.",
        "Built a weighted campus-prioritization model across seven institutional criteria to support market selection.",
        "Built a Streamlit dashboard with a competitor similarity view and event recommendation prototype.",
        "Presented the analysis, prototypes, and recommendations to the founder and leadership team.",
      ],
      tools: [
        "Python",
        "Streamlit",
        "Scoring Models",
        "Market Analysis",
        "Stakeholder Management",
      ],
    },
    {
      company: "Mathco",
      role: "Data Analyst",
      location: "Bengaluru, India",
      period: "Jan 2024 - Jul 2025",
      bullets: [
        "Standardized retail feeds from 20+ third-party vendors in Python and pandas for a Fortune 1 retail client. Resolved naming conflicts and converted 4+ date formats into one BigQuery schema.",
        "Built SQL and Python checks for row counts, business rules, duplicates, nulls, and schema drift. Added QA logging and cut recurring pipeline errors by 60%.",
        "Identified about $20M in potential growth opportunity across 6+ retail segments with SQL window functions and period-over-period analysis. Reviewed the estimate with the client's Data Science and Decisions team.",
        "Automated nightly SQL refreshes and time-series forecasts in Google Cloud Platform, cutting reporting turnaround from 2 days to 6 hours.",
        "Built Tableau dashboards for year-to-date, market-share, and category performance against historical baselines.",
        "Traced vendor-feed failures upstream and documented fixes and dependencies in Confluence and JIRA.",
      ],
      tools: [
        "SQL",
        "Python",
        "pandas",
        "BigQuery",
        "GCP",
        "Tableau",
        "Excel",
        "JIRA",
        "Confluence",
      ],
    },
  ],
  projects: [
    {
      title: "ERP Change-Data Lakehouse on Databricks",
      shortTitle: "ERP Change-Data Lakehouse",
      slug: "erp-cdc-lakehouse",
      badge: "Flagship / Data Engineering",
      visual: {
        label: "ERP Change-Data Lakehouse",
        stages: [
          "Bronze / Auto Loader",
          "Silver / Delta MERGE",
          "Gold / Reconciled marts",
        ],
      },
      tags: ["Data Engineering"],
      highlights: [
        { label: "Synthetic Change Records", value: "56,005" },
        { label: "Successful Loads", value: "11 / 11" },
        { label: "Failed Runs", value: "0" },
      ],
      impact:
        "Designed a Databricks pipeline that reconciles 56K ERP changes against an answer key, including late, duplicated, and out-of-order records.",
      description:
        "A seeded Python generator creates synthetic SAP-style records and nested JSON telemetry across seven objects. One full load and ten daily drops include 11 deliberately injected data problems.",
      caseStudy: {
        problem:
          "Keep reporting correct when ERP changes arrive late, twice, or out of order.",
        approach:
          "Auto Loader ingests drops into seven append-only Delta tables. Sequence-guarded MERGE and tombstones protect Silver from stale writes and replayed deletes. Lakeflow AUTO CDC builds SCD Type 2 customer history. Gold applies order-date currency rates and point-in-time customer segments.",
      },
      tech: [
        "Databricks",
        "Delta Lake",
        "Auto Loader",
        "CDC",
        "SCD Type 2",
        "Asset Bundles",
      ],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/Photon7777/erp-cdc-lakehouse",
        },
      ],
      featuredOutcome: "56K change records / 11 loads / 0 failed runs",
    },
    {
      title: "RetailIQ: Retail Demand Intelligence",
      shortTitle: "RetailIQ",
      slug: "retailiq",
      badge: "Analytics Engineering",
      image: "/project-images/retailiq-dashboard.webp",
      imageAlt:
        "RetailIQ dashboard with Snowflake, dbt, forecasting, and demand planning views",
      tags: ["Analytics Engineering", "Data Engineering"],
      highlights: [
        { label: "Weekly Sales Records", value: "421K" },
        { label: "Time-Based Holdout Rows", value: "84K" },
        { label: "Forecast WAPE", value: "12.9%" },
        { label: "Migration Models and Tests", value: "83 / 83" },
        { label: "Migration Reconciliation Checks", value: "72" },
      ],
      impact:
        "Built a Snowflake and dbt retail demand platform and a Databricks migration with 72 automated reconciliation checks. The forecast recorded 12.9% WAPE on an 84K-row time-based holdout.",
      description:
        "The original pipeline moves 421K weekly sales records across 45 stores from a public Kaggle dataset into Snowflake and dbt. Its Streamlit app runs in Docker on Google Cloud Run.",
      caseStudy: {
        problem:
          "Turn 421K weekly retail sales records into reliable demand, stockout, anomaly, and KPI views.",
        approach:
          "Built Python preparation, Cloud Storage landing, Snowflake raw tables, dbt staging and marts, and a Random Forest forecast. Added optional Airflow orchestration and Kafka streaming. The separate Databricks branch adds Auto Loader, governed Delta tables, deduplicated Silver, and reconciliation against the original baseline.",
      },
      tech: [
        "dbt",
        "Snowflake",
        "Databricks",
        "Python",
        "Random Forest",
        "Cloud Run",
        "Airflow",
        "Kafka",
        "Docker",
        "Streamlit",
      ],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/Photon7777/retailiq-demand-intelligence",
        },
        {
          label: "Demo",
          url: "https://retailiq-demand-intelligence-420746557396.us-central1.run.app/",
        },
      ],
      featuredOutcome: "Snowflake and dbt / 72 Databricks migration checks",
    },
    {
      title: "EMS Command",
      shortTitle: "EMS Command",
      slug: "ems-command",
      badge: "Microsoft-Sponsored Capstone",
      image: "/project-images/ems-command-intake.webp",
      imageAlt:
        "EMS Command with a synthetic case transcript, reviewed fields, and an audit timeline",
      imageCaption: "Narrative evidence and reviewed fields",
      tags: ["Applied AI", "Cloud Engineering"],
      highlights: [
        { label: "Backend Tests Passed", value: "41" },
        { label: "Frontend Tests Passed", value: "12" },
        { label: "Core Data Entities", value: "13" },
      ],
      impact:
        "Built the Azure version of a capstone app where speech and AI draft an emergency handoff and a person approves each step.",
      description:
        "The app separates the original narrative, AI-generated drafts, and human-approved case records.",
      caseStudy: {
        problem:
          "Speech and AI draft the handoff. A person approves each step.",
        approach:
          "Azure AI Speech transcribes the narrative, and Azure OpenAI drafts structured intake fields for review. The user reviews vitals and treatments, approves a destination selected from rule-ranked fictional facilities, and prepares a structured SBAR handoff. Approvals are recorded in an audit trail.",
      },
      tech: [
        "React",
        "TypeScript",
        "FastAPI",
        "Azure SQL",
        "Azure OpenAI",
        "Azure AI Speech",
        "SQLAlchemy",
        "Azure Container Apps",
        "Bicep",
        "GitHub Actions",
      ],
      links: [],
      featuredOutcome: "Microsoft-sponsored capstone / Azure deployment",
    },
    {
      title: "Forensic Analytics App",
      shortTitle: "Forensic Analytics",
      slug: "forensic-analytics-dashboard",
      badge: "Best Data Scientist",
      image: "/project-images/ey-forensic.webp",
      imageAlt: "Forensic analytics app with case investigation modules",
      tags: [
        "Forensic Testing",
        "z-score and IQR Outliers",
        "Benford Diagnostics",
      ],
      highlights: [
        { label: "Invoices With Timing Violations", value: "45.2%" },
        { label: "Pre-release Line Items", value: "818" },
        { label: "Total Line Items", value: "4,673" },
      ],
      impact:
        "Flagged timing violations in 45.2% of invoices and pre-release sales in 818 of 4,673 line items from EY's dataset.",
      description:
        "Built a Streamlit app for the team's entry in the EY x UMD Swindle in the Age of AI Challenge.",
      caseStudy: {
        problem: "Find signs of fabrication in an EY-supplied winery dataset.",
        approach:
          "Combined chronology and consistency rules, z-score and interquartile-range checks, and Benford-style diagnostics in a weighted invoice risk score with drilldowns.",
      },
      tech: [
        "Python",
        "pandas",
        "Streamlit",
        "Forensic Testing",
        "Statistical Outlier Tests",
      ],
      links: [
        { label: "GitHub", url: "https://github.com/Photon7777/EY_APP" },
        { label: "Demo", url: "https://eyforensic.streamlit.app/" },
      ],
    },
    {
      title: "North Peak Coffee Case: Tableau Data Story",
      shortTitle: "North Peak Coffee Case",
      slug: "north-peak-coffee",
      badge: "Tableau Data Story",
      image: "/project-images/north-peak-coffee.webp",
      imageAlt:
        "North Peak Coffee Tableau chart comparing annual store openings and growth rates for a fictional chain",
      imageCaption: "Annual openings and growth rates, North Peak Coffee Tableau story",
      tags: ["Data Analysis", "Data Storytelling"],
      highlights: [
        { label: "Store-Months", value: "75,389" },
        { label: "Revenue Growth From New Stores", value: "99%" },
        { label: "Modeled Openings Per Year", value: "~23" },
      ],
      impact:
        "Designed a three-dashboard Tableau story that traced 99% of ten-year revenue growth to new stores and sized a plan of about 23 openings a year.",
      description:
        "The course dataset covers 691 fictional stores and 75,389 store-months from 2015 to 2025. I added a BLS restaurant price index to compare order volume and prices.",
      caseStudy: {
        problem:
          "How should a fictional coffee chain grow after store openings stall?",
        approach:
          "Combined cohort analysis, a price and volume comparison, and sensitivity testing in three Tableau dashboards with nine charts and interactive market, store-type, and openings controls.",
      },
      tech: [
        "Tableau",
        "Data Storytelling",
        "Cohort Analysis",
        "Sensitivity Analysis",
      ],
      links: [
        {
          label: "Tableau Public",
          url: "https://public.tableau.com/app/profile/sai.praneeth.kathi.moksha.gnana/viz/Sai_Praneeth_North_Peak_Coffee_Final/NorthPeakCoffeeWeGrowWhenWeBuild",
        },
      ],
    },
    {
      title: "NexLearn AI",
      shortTitle: "NexLearn AI",
      slug: "nexgen-agentic-platform",
      badge: "Honorable Mention",
      image: "/project-images/nexgen-agentic-platform.webp",
      imageAlt: "NexLearn AI Streamlit study planning interface",
      tags: ["Applied AI", "Agentic Planning"],
      highlights: [
        { label: "Team Members", value: "4" },
        { label: "Recognition", value: "Honorable Mention" },
      ],
      impact:
        "Led a four-person team as technical lead on a LangChain agent that turns a syllabus into a prioritized study plan scheduled in Google Calendar.",
      description:
        "NexLearn AI helps UMD students plan assignments, summarize topics, generate quizzes and flashcards, and track progress.",
      caseStudy: {
        problem:
          "Turn a syllabus and an assignment list into a study schedule.",
        approach:
          "Built the Streamlit interface, assignment ingestion and validation, priority and scheduling logic, a LangChain zero-shot agent with custom tools, and Google Calendar integration.",
      },
      tech: [
        "Streamlit",
        "LangChain",
        "LLM Agents",
        "OpenAI API",
        "Google Calendar API",
      ],
      links: [
        { label: "GitHub", url: "https://github.com/Photon7777/NexGen_Deploy" },
        { label: "Demo", url: "https://nexgen-ai.streamlit.app/" },
      ],
    },
    {
      title: "Mixalyzer - Marketing Mix Optimizer",
      shortTitle: "Mixalyzer",
      slug: "mixalyzer",
      badge: "MMM + GenAI",
      image: "/project-images/mixalyzer-dashboard.webp",
      imageAlt:
        "Mixalyzer marketing mix optimization dashboard screenshot with KPI cards and budget planning controls",
      tags: ["Data Analysis", "AI Analytics", "Business Optimization"],
      highlights: [
        { label: "Model Trust", value: "MAPE" },
        { label: "Budget Planning", value: "What-if" },
        { label: "Optimization", value: "MMM" },
        { label: "Responsible AI", value: "Audit" },
      ],
      impact:
        "Built an AI-powered marketing mix optimization platform for channel ROI, budget simulation, model trust, and stakeholder-ready recommendations.",
      description:
        "Mixalyzer helps growth teams upload marketing data, evaluate readiness, train marketing mix models, compare baselines, simulate spend changes, optimize allocation, and export executive-ready evidence.",
      caseStudy: {
        problem:
          "Marketing teams need to know which channels drive incremental revenue and where the next budget dollar should go.",
        approach:
          "Built a Streamlit decision-support app with MMM modeling, adstock and saturation features, baseline comparison, budget optimization, confidence ranges, and grounded AI recommendations.",
        result:
          "Delivered a planning workflow with model trust badges, responsible AI checks, and exportable recommendations for growth, finance, and executive teams.",
      },
      decisions: [
        "Combined model diagnostics, budget simulation, and narrative recommendations in one Streamlit workflow.",
        "Used baseline comparison and confidence ranges so optimization output reads as decision support, not a black box.",
        "Kept GitHub and live demo access available for reviewers who want to inspect both code and product behavior.",
      ],
      preview: {
        type: "mixalyzer",
        title: "Interactive Scenario Preview",
        caption:
          "Switch scenarios to preview how a marketer can compare allocation patterns before opening the full Streamlit app.",
        liveEmbed: "https://mixalyzer.streamlit.app/?embed=true",
      },
      tech: [
        "Python",
        "Streamlit",
        "Marketing Mix Modeling",
        "Ridge Regression",
        "Bayesian MMM",
        "OpenAI",
        "Excel Exports",
        "Responsible AI",
      ],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/Photon7777/marketing-mix-optimizer",
        },
        { label: "Demo", url: "https://mixalyzer.streamlit.app/" },
      ],
    },
  ],
  distinctions: [
    {
      title: "Best Data Scientist, EY x UMD (2026)",
      detail:
        "Individual award for the forensic analytics app I built for our team's Swindle in the Age of AI Challenge entry.",
    },
    {
      title: "Best Capstone Award, Mathco Training Program (2024)",
      detail:
        "Selected from about 150 trainees for a Streamlit market basket analysis project.",
    },
    {
      title: "Honorable Mention, Agentic AI Case Competition (2025)",
      detail:
        "Technical lead of the four-person team that built NexLearn AI with Google Calendar scheduling.",
    },
    {
      title: "Project Impact Recognition, Mathco (2025)",
      detail:
        "Recognized for ownership, QA rigor, and automation of a Fortune 1 retail client's reporting workflows.",
    },
  ],
};
