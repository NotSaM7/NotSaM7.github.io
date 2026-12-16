export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: string;
  description: string;
  techStack: string[];
  features: string[];
  liveUrl?: string;
  githubUrl: string;
  icon: string;
  showInResume?: boolean;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution?: string;
  period: string;
  gpa?: string;
  coursework: string[];
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  description: string;
  credentialUrl?: string;
}

export interface ExtracurricularItem {
  title: string;
  description: string;
}

export interface AppMeta {
  id: string;
  title: string;
  dockTitle: string;
  iconType: 'user' | 'folder' | 'terminal' | 'file-text' | 'mail' | 'github' | 'linkedin' | 'trash';
  defaultWidthRatio: number;
  defaultHeightRatio: number;
}

export const APPS_REGISTRY: Record<string, AppMeta> = {
  about: {
    id: 'about',
    title: 'About Me',
    dockTitle: 'About Me',
    iconType: 'user',
    defaultWidthRatio: 0.65,
    defaultHeightRatio: 0.62,
  },
  projects: {
    id: 'projects',
    title: 'Projects',
    dockTitle: 'Finder',
    iconType: 'folder',
    defaultWidthRatio: 0.68,
    defaultHeightRatio: 0.68,
  },
  skills: {
    id: 'skills',
    title: 'Skills & Stack',
    dockTitle: 'Terminal',
    iconType: 'terminal',
    defaultWidthRatio: 0.64,
    defaultHeightRatio: 0.64,
  },
  resume: {
    id: 'resume',
    title: 'Resume',
    dockTitle: 'Resume',
    iconType: 'file-text',
    defaultWidthRatio: 0.68,
    defaultHeightRatio: 0.72,
  },
  contact: {
    id: 'contact',
    title: 'Contact',
    dockTitle: 'Messages',
    iconType: 'mail',
    defaultWidthRatio: 0.60,
    defaultHeightRatio: 0.62,
  },
};

export const PORTFOLIO_DATA = {
  personal: {
    name: 'Swayam Jain',
    title: 'Full-Stack Developer & AI Builder',
    headline: 'Full-Stack Development · AI Products · Quantitative Systems',
    email: 'swayamjain58@gmail.com',
    github: 'https://github.com/NotSaM7',
    linkedin: 'https://www.linkedin.com/in/swayam-jain-8402a0277/',
    instagram: 'https://www.instagram.com/jain.swayam7/',
    portfolioUrl: 'https://notsam7.github.io/',
    resumePdfUrl: '/resume.pdf',
    resumeDownloadUrl: '/resume.pdf',
  },
  bio: {
    badge: 'Full-Stack Developer & AI Builder',
    lead: 'I build products of value to the end-users. I typically start with a practical problem in mind and iterate towards the simplest possible solution that can be shipped as a product.',
    paragraphs: [
      'I like to call it vibe coding; building applications using AI-assisted development while understanding the internals, the architectural decisions, the APIs, implementations, edge cases, constraints, and limitations. The AI helps with faster prototyping, but I get to understand what I build.',
      'My interests lie in the intersection of software, AI, and quantitative systems. I have built an autonomous AI research agent for quantitative trading, a WhatsApp-based personal expense tracker, an SLM-powered used car discovery engine, and a paper-trading platform for NSE. Most of my learning comes from first principles and implementing my own understanding of a concept.',
      'Debugging is as interesting as building for me; I am always looking to simplify a system, optimize a process, and automate a mundane task that can be turned into a product.'
    ],
    creed: 'I build to learn and learn to build. I believe in shipping over thinking.',
    currentFocus: 'Engineering autonomous AI agents, high-throughput quantitative pipelines, and clean full-stack web applications.',
    funFacts: [
      { label: 'Approach', value: 'Vibe Coding + Deep Architecture' },
      { label: 'Interests', value: 'Software, AI & Quantitative Systems' },
      { label: 'Mindset', value: 'First Principles & Systems Simplification' },
      { label: 'Philosophy', value: 'Shipping Over Thinking' },
    ]
  },
  education: {
    degree: 'Bachelor of Technology (B.Tech) in Computer Science and Engineering',
    institution: 'SRM Institute of Science and Technology - Ghaziabad',
    period: '2023 – 2027',
    gpa: 'CGPA: 8.17 / 10.0',
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems (DBMS)',
      'Operating Systems',
      'Object-Oriented Design & Programming (OOP)',
      'Computer Networks',
      'Artificial Intelligence',
      'Data Science',
      'Data Mining & Analytics'
    ],
  } as EducationItem,
  certificates: [
    {
      title: 'Data Analytics Job Simulation (Tata iQ)',
      issuer: 'Tata Group',
      date: 'August 2026',
      description: 'Conducted exploratory data analysis (EDA) and credit risk indicator modeling; architected an agentic AI delinquency recovery and collections strategy.'
    },
    {
      title: 'Natural Language Processing (IIT)',
      issuer: 'NPTEL',
      date: 'April 2026',
      description: 'Completed rigorous curriculum covering tokenization, statistical language models, sequence-to-sequence networks, and transformer-based NLP pipelines.'
    }
  ] as CertificateItem[],
  certificate: {
    title: 'Natural Language Processing (IIT)',
    issuer: 'NPTEL',
    date: 'April 2026',
    description: 'Completed rigorous curriculum covering tokenization, statistical language models, sequence-to-sequence networks, and transformer-based NLP pipelines.'
  } as CertificateItem,
  skills: [
    {
      title: 'Languages',
      icon: 'Code2',
      skills: ['Python', 'SQL', 'Java', 'TypeScript', 'JavaScript']
    },
    {
      title: 'Frameworks & Libraries',
      icon: 'Layers',
      skills: ['FastAPI', 'React', 'Node.js', 'LangGraph', 'LangChain (RAG)', 'SQLAlchemy', 'Pandas', 'NumPy', 'Scikit-Learn', 'Matplotlib', 'Vite', 'Material UI']
    },
    {
      title: 'Databases',
      icon: 'Database',
      skills: ['PostgreSQL (pgvector)', 'Supabase', 'MySQL', 'SQLite', 'MongoDB']
    },
    {
      title: 'APIs & Cloud',
      icon: 'Cloud',
      skills: ['REST APIs', 'Google Gemini API', 'Meta Cloud API', 'Vercel']
    },
    {
      title: 'Developer Tools',
      icon: 'Wrench',
      skills: ['Git', 'GitHub', 'Power BI', 'Tableau']
    }
  ] as SkillCategory[],
  extracurriculars: [
    {
      title: 'Competitive Programming & Technical Exploration',
      description: 'Independently research quantitative trading strategies and financial markets beyond the academic curriculum.'
    },
    {
      title: 'Strategic Gaming & Esports',
      description: 'Compete in multiplayer and strategy-based games requiring analytical thinking and fast decision-making under pressure.'
    }
  ] as ExtracurricularItem[],
  projects: [
    {
      id: 'quant-trading',
      title: 'Quant Trading App',
      year: 'June 2026',
      category: 'Quantitative Finance & Agentic Systems',
      description: 'A quantitative trading platform featuring an episodic strategy memory RAG pipeline with Supabase pgvector and Gemini embeddings, an autonomous LangGraph ReAct agent with 6 financial tools, parallel NSE screening across 134 stocks, per-account NSE market-hours auto-trading (10s take-profit checks & 60s scans), and a 2×ATR14 trailing stop / backtesting engine.',
      techStack: ['Python', 'FastAPI', 'PostgreSQL (Supabase, pgvector)', 'LangGraph', 'Gemini API', 'SQLAlchemy', 'Pandas', 'NumPy', 'React', 'TypeScript'],
      features: [
        'Built a LangGraph ReAct agent that combines pricing, technical indicators, peer momentum, news sentiment, backtesting, and trade history to produce cited BUY/HOLD/SELL analyses in ~30 seconds.',
        'Developed a RAG pipeline using Gemini’s 768-dimensional embeddings and HNSW cosine search in pgvector to retrieve similar trades across six market regimes and flag breakout setups with historical win rates below 40%.',
        'Reduced full-universe scan time by ~10× using a 10-worker thread pool to screen 134 NSE-listed stocks and rank momentum candidates using SMA, RSI, and ATR.',
        'Built a multi-tenant FastAPI backend with JWT authentication and row-level data isolation. Implemented per-account take-profit checks every 10 seconds during NSE market hours, 2×ATR trailing stops, and backtests that report Sharpe ratio, maximum drawdown, and win rate.'
      ],
      liveUrl: 'https://quant-trading-zeta.vercel.app/',
      githubUrl: 'https://github.com/NotSaM7/quant_trading',
      icon: 'TrendingUp'
    },
    {
      id: 'whatsapp-expense',
      title: 'Expense Tracker via WhatsApp',
      year: 'November 2026',
      category: 'Conversational NLP & Financial Systems',
      description: 'A zero-friction personal finance system integrating Meta Cloud API (WhatsApp Webhooks), Gemini AI, and automated Gmail bank/UPI alert ingestion via Google Apps Script into a multi-bucket Supabase architecture.',
      techStack: ['TypeScript', 'React', 'Node.js', 'Meta Cloud API', 'Gemini AI', 'Google Apps Script', 'PostgreSQL (Supabase)', 'Vercel'],
      features: [
        'Built a personal-use conversational expense tracker integrating Meta Cloud API (WhatsApp Webhooks, raw-body signature verification) and Gemini AI to parse natural-language inputs (e.g., "rs 247 debit food") for zero-friction logging.',
        'Engineered an automated Gmail bank & UPI alert importer using Google Apps Script (5-min polling, DMARC verification) to ingest IDFC and HDFC RuPay Credit Card alerts into Supabase RPCs with instant WhatsApp confirmations.',
        'Developed an access-key-protected React & TypeScript dashboard with a Node.js/Supabase backend, supporting multi-bucket balance tracking, auto-resetting monthly budgets, transaction auditing, and debit/credit visualizations.'
      ],
      githubUrl: 'https://github.com/NotSaM7/expense-tracker-via-whatsapp',
      icon: 'MessageSquare'
    },
    {
      id: 'cars24-slm',
      title: 'Cars24 SLM Discovery Engine',
      year: 'November 2026',
      category: 'Domain-Grounded SLM & Regulatory Analytics',
      description: 'An SLM-powered used car discovery engine integrating Groq cloud inference with a local rule-based fallback, Delhi-NCR NGT statutory age checks, compound depreciation forecasting, and 140-point inspection summaries across 516 real Cars24 listings.',
      techStack: ['Python', 'FastAPI', 'Groq API (SLM)', 'SQLite', 'Pydantic', 'Streamlit', 'Vercel'],
      features: [
        'Built an SLM-powered used car discovery engine integrating Groq cloud inference with a local rule-based fallback to parse unstructured buyer queries (budget, city, tenure, and prioritized features) across 516 real Cars24 listings.',
        'Engineered a Delhi-NCR regulatory & resale analytics pipeline enforcing NGT 10-year diesel and 15-year petrol statutory caps, compound depreciation forecasting, and 140-point inspection summaries via FastAPI and Vercel.'
      ],
      liveUrl: 'https://cars24slm.vercel.app/',
      githubUrl: 'https://github.com/NotSaM7/cars24-SLM',
      icon: 'Car'
    },
    {
      id: 'stock-sim',
      title: 'Stock Trading Simulation Game',
      year: 'April 2026',
      category: 'Fintech Simulation',
      description: 'An Indian equity (NSE) paper-trading simulation platform with live yfinance market data feeds, zero-risk virtual order execution, and interactive candlestick portfolio analytics.',
      techStack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Vite', 'Material UI', 'yfinance'],
      features: [
        'Built an Indian equity (NSE) paper-trading platform integrating real-time market data streams via yfinance, allowing users to execute simulated limit/market orders with virtual currency and zero capital exposure.',
        'Engineered a client-side portfolio management engine rendering interactive line and candlestick charts to compute dynamic asset allocation, total position valuation, and real-time unrealized/realized P&L calculations.'
      ],
      githubUrl: 'https://github.com/NotSaM7/stock_sim',
      icon: 'Gamepad2',
      showInResume: false
    }
  ] as ProjectItem[]
};
