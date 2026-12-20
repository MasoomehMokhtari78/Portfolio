export type Project = {
  slug: string; title: string; category: string; summary: string; problem: string;
  role: string; architecture: string[]; decisions: [string, string][];
  evidence: string; limits: string; stack: string[];
  links: { label: string; url: string }[];
  image?: string; imageAlt?: string; gallery?: { src: string; alt: string }[];
};
export const projects: Project[] = [
  {
    "slug": "forge-ai",
    "title": "ForgeAI",
    "category": "Applied AI / RAG",
    "summary": "A local-first AI workspace for understanding and exploring codebases.",
    "problem": "Code assistants can retrieve irrelevant files, lose context across related modules and give answers that are difficult to verify. I wanted a repository-aware workflow that could inspect code without sending it to a hosted model.",
    "role": "Designed and implemented the retrieval pipeline, backend services, bounded inspection tools and Next.js workspace.",
    "architecture": [
      "Repository ingestion",
      "Hybrid retrieval",
      "Read-only agent",
      "Grounded answer"
    ],
    "decisions": [
      [
        "Retrieval before generation",
        "Combine dense pgvector search, PostgreSQL full-text search and path relevance with reciprocal rank fusion. This addresses code identifiers and directory context rather than relying on embeddings alone."
      ],
      [
        "Constrained exploration",
        "Limit agent iterations, tool calls and file-read lengths. Tools inspect files without modifying the repository."
      ],
      [
        "Local inference",
        "Use Ollama for model inference and local embeddings; evidence handles connect responses to inspected sources."
      ]
    ],
    "evidence": "The repository documents 235 passing backend tests and 41 passing browser tests, plus retrieval and grounding evaluation suites. These are repository-reported results, not independently rerun for this portfolio.",
    "limits": "Evaluation is tied to the documented test corpus; the reported scores are not a guarantee of generalization to arbitrary repositories.",
    "stack": [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Ollama",
      "Next.js"
    ],
    "links": [
      {
        "label": "Source code",
        "url": "https://github.com/MasoomehMokhtari78/forge-ai"
      },
      {
        "label": "Recorded walkthrough",
        "url": "https://github.com/MasoomehMokhtari78/forge-ai/blob/main/docs/demo.webm"
      },
      {
        "label": "Evaluation suite",
        "url": "https://github.com/MasoomehMokhtari78/forge-ai/tree/main/backend/evals"
      }
    ],
    "image": "https://raw.githubusercontent.com/MasoomehMokhtari78/forge-ai/main/docs/screenshots/02-workspace.png",
    "imageAlt": "Actual ForgeAI repository workspace showing a code file and navigation",
    "gallery": [
      {
        "src": "https://raw.githubusercontent.com/MasoomehMokhtari78/forge-ai/main/docs/screenshots/03-semantic-search.png",
        "alt": "ForgeAI semantic search interface"
      },
      {
        "src": "https://raw.githubusercontent.com/MasoomehMokhtari78/forge-ai/main/docs/screenshots/04-knowledge-analysis.png",
        "alt": "ForgeAI knowledge-guided analysis interface"
      }
    ]
  },
  {
    "slug": "serviceflow",
    "title": "ServiceFlow",
    "category": "Backend / Applied AI",
    "summary": "Restaurant operations software with tenant-aware authorization and a read-only AI analyst.",
    "problem": "Restaurant teams need to coordinate orders and preparation stations while managers need trustworthy operational metrics. AI explanations should not be allowed to invent operational numbers or mutate orders.",
    "role": "Built the multi-tenant backend, operational workflows, database schema, manager analytics and React interface.",
    "architecture": [
      "Waiter & kitchen UI",
      "FastAPI services",
      "PostgreSQL metrics",
      "Analyst / fallback"
    ],
    "decisions": [
      [
        "Tenant boundaries",
        "Composite foreign keys and tenant-aware JWT claims scope data and actions to the intended restaurant, branch and role."
      ],
      [
        "Facts before explanations",
        "Calculate performance and delays in SQL. Separate measured facts from the generated narrative and restrict the analyst to supported intents."
      ],
      [
        "Availability without AI",
        "Keep order processing and metrics independent of the model; provide a deterministic summary if the provider is unavailable."
      ]
    ],
    "evidence": "The repository reports 51 backend tests against PostgreSQL, a successful frontend build and a demonstrated offline waiter-to-kitchen-to-manager workflow.",
    "limits": "Gemini integration is implemented but live provider requests, cost and latency were not verified. The fallback is deterministic, not an LLM.",
    "stack": [
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "React",
      "TypeScript"
    ],
    "links": [
      {
        "label": "Source code & verification notes",
        "url": "https://github.com/MasoomehMokhtari78/serviceflow"
      }
    ]
  },
  {
    "slug": "sentiment-analysis-mlops",
    "title": "Sentiment Analysis Pipeline",
    "category": "ML infrastructure",
    "summary": "A reproducible workflow for data processing, training, experiment tracking and model serving.",
    "problem": "A model experiment is difficult to reproduce when dataset transformations, training configuration and artifacts are tracked separately.",
    "role": "Implemented data processing, versioned pipeline stages, experiment tracking, model registry integration and serving workflow.",
    "architecture": [
      "Versioned data",
      "DVC processing",
      "Training & MLflow",
      "Containerized serving"
    ],
    "decisions": [
      [
        "Version the inputs",
        "Use DVC to synchronize data and pipeline definitions with code, and apply augmentation only to training data."
      ],
      [
        "Track experiments persistently",
        "Use MLflow with SQLite to preserve metrics, hyperparameters and model artifacts across runs."
      ],
      [
        "Separate serving from training",
        "Expose the model through a FastAPI service and document Docker-based integration and CI testing."
      ]
    ],
    "evidence": "The repository includes pipeline definitions, execution instructions, training entry points and integration documentation.",
    "limits": "Monitoring and drift detection are listed as pending in the project documentation. No production uptime or accuracy improvement is claimed.",
    "stack": [
      "Python",
      "DVC",
      "MLflow",
      "Prefect",
      "FastAPI",
      "Docker"
    ],
    "links": [
      {
        "label": "Source code",
        "url": "https://github.com/MasoomehMokhtari78/sentiment-analysis-mlops"
      },
      {
        "label": "Architecture documentation",
        "url": "https://github.com/MasoomehMokhtari78/sentiment-analysis-mlops/blob/main/docs/ARCHITECTURE.md"
      }
    ]
  },
  {
    "slug": "engineering-growth-kit",
    "title": "Engineering Growth Kit",
    "category": "Developer tooling / Open source",
    "summary": "A framework for using coding agents while retaining ownership of technical decisions.",
    "problem": "Coding agents can make implementation faster without necessarily improving the engineer’s ability to evaluate trade-offs or explain the resulting architecture.",
    "role": "Created the scaffold, agent guidance, engineering templates, examples and competency/evidence models.",
    "architecture": [
      "Problem framing",
      "Design alternatives",
      "Implementation",
      "Evidence & review"
    ],
    "decisions": [
      [
        "Agent-agnostic structure",
        "Use plain files and templates instead of requiring a particular model provider or application runtime."
      ],
      [
        "Decisions over checklists",
        "Make assumptions, alternatives, experiment designs and evidence explicit before treating generated code as a solution."
      ],
      [
        "Reusable workflows",
        "Supply a scaffold and agent adapters that can be installed into existing repositories."
      ]
    ],
    "evidence": "The public repository contains the scaffold, templates, examples and Codex adapter.",
    "limits": "It is a self-assessment and workflow aid, not a certification or proof of engineering mastery.",
    "stack": [
      "Markdown",
      "Agent workflows",
      "Developer tooling"
    ],
    "links": [
      {
        "label": "Source code",
        "url": "https://github.com/MasoomehMokhtari78/engineering-growth-kit"
      },
      {
        "label": "Codex skills",
        "url": "https://github.com/MasoomehMokhtari78/engineering-growth-kit/tree/main/adapters/codex"
      }
    ]
  },
  {
    "slug": "react-snippet-ui",
    "title": "react-snippet-ui",
    "category": "Frontend / Published package",
    "summary": "A reusable React library for displaying, styling and exporting code snippets.",
    "problem": "Code snippets need consistent presentation across applications while allowing developers to customize theme, syntax and export behavior.",
    "role": "Built and published the reusable component library, context API, syntax customization and image export features.",
    "architecture": [
      "Code input",
      "React context",
      "Theme & syntax",
      "PNG / SVG export"
    ],
    "decisions": [
      [
        "Composable API",
        "Expose a layout component and context provider so applications can integrate the editor and export actions."
      ],
      [
        "Customization",
        "Support built-in themes, custom syntax rules, background settings and editor styling."
      ],
      [
        "Distribution",
        "Publish the component as an npm package and keep an example application separate from the library."
      ]
    ],
    "evidence": "The library is published on npm; the repository contains usage examples and supported props.",
    "limits": "The screenshot is from the companion demo application, not the package registry. No download counts or adoption metrics are claimed.",
    "stack": [
      "React",
      "TypeScript",
      "npm"
    ],
    "links": [
      {
        "label": "Package on npm",
        "url": "https://www.npmjs.com/package/react-snippet-ui"
      },
      {
        "label": "Source code",
        "url": "https://github.com/MasoomehMokhtari78/code-snippet-package"
      },
      {
        "label": "Demo application",
        "url": "https://code-snippet-eta.vercel.app/"
      }
    ],
    "image": "/images/code-snippet.PNG",
    "imageAlt": "Actual companion code snippet demo application"
  },
  {
    "slug": "business-automation",
    "title": "Business Workflow Automation",
    "category": "Professional work / Applied AI",
    "summary": "Turning operational bottlenecks into internal software, analytics and AI-assisted workflows.",
    "problem": "Manual work across business departments can be repetitive and difficult to coordinate. A technically impressive model alone does not address the process or the people who use it.",
    "role": "Work directly with departments to understand requirements, assess feasible automation opportunities and implement internal tools and Python services.",
    "architecture": [
      "Workflow discovery",
      "Requirements & feasibility",
      "Software / AI integration",
      "Review with users"
    ],
    "decisions": [
      [
        "Start with the process",
        "Identify manual steps and the actual business need before deciding whether AI is appropriate."
      ],
      [
        "Integrate with existing operations",
        "Develop backend services and analytical interfaces that fit existing work rather than forcing a separate workflow."
      ],
      [
        "Keep implementation practical",
        "Consider access control, deployment and operational constraints alongside the AI capability."
      ]
    ],
    "evidence": "Professional experience includes internal software, analytics dashboards, Python/FastAPI services and cross-department workflow analysis.",
    "limits": "Employer systems, client data, internal screenshots and non-public performance metrics are intentionally excluded. This is a scope-of-work case study, not a claim of quantified savings.",
    "stack": [
      "Python",
      "FastAPI",
      "Analytics",
      "Workflow automation"
    ],
    "links": []
  }
];
export const experience = [
  {period:"Nov 2026 – present",role:"AI Engineer",domain:"Applied AI & workflow automation",description:"Collaborate with business teams to analyze workflows, develop Python services, build internal analytics applications and integrate practical automation solutions."},
  {period:"Oct 2025 – present",role:"Software Engineer",domain:"Full-stack & AI applications",description:"Develop LLM-powered applications, REST integrations, authentication and role-based access, and contribute to application delivery and CI/CD."},
  {period:"Oct 2023 – Sep 2025",role:"Frontend Developer",domain:"Fintech software",description:"Built React and TypeScript interfaces for payment and reporting workflows, reusable components and API integrations."}
];
export const skills = [
  {label:"AI systems",items:["LLM integration","RAG","Hybrid retrieval","Embeddings","Evaluation","Ollama"]},
  {label:"Backend & data",items:["Python","FastAPI","Django","SQL","PostgreSQL","pgvector","RabbitMQ","SQLAlchemy"]},
  {label:"Infrastructure",items:["Docker","Linux","CI/CD","MLflow","DVC","Prefect"]},
  {label:"Frontend",items:["TypeScript","React","Next.js","Redux Toolkit","Tailwind CSS"]},
  {label:"Quality & security",items:["Pytest","Vitest","Authentication","RBAC","Input validation"]}
];
export const github = "https://github.com/MasoomehMokhtari78";
export const email = "masoomehmokhtari693@gmail.com";
