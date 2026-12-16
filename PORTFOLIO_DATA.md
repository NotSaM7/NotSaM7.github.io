# Portfolio Content Inventory

Single source of truth for all portfolio data, synced directly with the official resume.

---

## Personal Info
- **Name**: Swayam Jain
- **Title**: Full-Stack Developer & AI Builder
- **Headline**: Full-Stack Development · AI Products · Quantitative Systems
- **Email**: swayamjain58@gmail.com
- **GitHub**: https://github.com/NotSaM7
- **LinkedIn**: https://www.linkedin.com/in/swayam-jain-8402a0277/
- **Portfolio**: https://notsam7.github.io/
- **Resume PDF**: /resume.pdf

---

## About Me

### Full-Stack Developer & AI Builder
I build products of value to the end-users. I typically start with a practical problem in mind and iterate towards the simplest possible solution that can be shipped as a product.

I like to call it vibe coding; building applications using AI-assisted development while understanding the internals, the architectural decisions, the APIs, implementations, edge cases, constraints, and limitations. The AI helps with faster prototyping, but I get to understand what I build.

My interests lie in the intersection of software, AI, and quantitative systems. I have built an autonomous AI research agent for quantitative trading, a WhatsApp-based personal expense tracker, an SLM-powered used car discovery engine, and a paper-trading platform for NSE. Most of my learning comes from first principles and implementing my own understanding of a concept.

Debugging is as interesting as building for me; I am always looking to simplify a system, optimize a process, and automate a mundane task that can be turned into a product.

> **“I build to learn and learn to build. I believe in shipping over thinking.”**

---

## Projects

### 1. Quant Trading App (June 2026)
- **Live Demo**: https://quant-trading-zeta.vercel.app/
- **GitHub**: https://github.com/NotSaM7/quant_trading
- **Tech Stack**: Python, FastAPI, PostgreSQL (Supabase, pgvector), LangGraph, Gemini API, SQLAlchemy, Pandas, NumPy, React, TypeScript
- **Key Points**:
  - Built a LangGraph ReAct agent that combines pricing, technical indicators, peer momentum, news sentiment, backtesting, and trade history to produce cited BUY/HOLD/SELL analyses in ~30 seconds.
  - Developed a RAG pipeline using Gemini’s 768-dimensional embeddings and HNSW cosine search in pgvector to retrieve similar trades across six market regimes and flag breakout setups with historical win rates below 40%.
  - Reduced full-universe scan time by ~10× using a 10-worker thread pool to screen 134 NSE-listed stocks and rank momentum candidates using SMA, RSI, and ATR.
  - Built a multi-tenant FastAPI backend with JWT authentication and row-level data isolation. Implemented per-account take-profit checks every 10 seconds during NSE market hours, 2×ATR trailing stops, and backtests that report Sharpe ratio, maximum drawdown, and win rate.

### 2. Expense Tracker via WhatsApp (November 2026)
- **GitHub**: https://github.com/NotSaM7/expense-tracker-via-whatsapp
- **Tech Stack**: TypeScript, React, Node.js, Meta Cloud API, Gemini AI, Google Apps Script, PostgreSQL (Supabase), Vercel
- **Key Points**:
  - Built a personal-use conversational expense tracker integrating Meta Cloud API (WhatsApp Webhooks, raw-body signature verification) and Gemini AI to parse natural-language inputs (e.g., "rs 247 debit food") for zero-friction logging.
  - Engineered an automated Gmail bank & UPI alert importer using Google Apps Script (5-min polling, DMARC verification) to ingest IDFC and HDFC RuPay Credit Card alerts into Supabase RPCs with instant WhatsApp confirmations.
  - Developed an access-key-protected React & TypeScript dashboard with a Node.js/Supabase backend, supporting multi-bucket balance tracking, auto-resetting monthly budgets, transaction auditing, and debit/credit visualizations.

### 3. Cars24 SLM Discovery Engine (November 2026)
- **Live Demo**: https://cars24slm.vercel.app/
- **GitHub**: https://github.com/NotSaM7/cars24-SLM
- **Tech Stack**: Python, FastAPI, Groq API (SLM), SQLite, Pydantic, Streamlit, Vercel
- **Key Points**:
  - Built an SLM-powered used car discovery engine integrating Groq cloud inference with a local rule-based fallback to parse unstructured buyer queries (budget, city, tenure, and prioritized features) across 516 real Cars24 listings.
  - Engineered a Delhi-NCR regulatory & resale analytics pipeline enforcing NGT 10-year diesel and 15-year petrol statutory caps, compound depreciation forecasting, and 140-point inspection summaries via FastAPI and Vercel.

### 4. Stock Trading Simulation Game (April 2026) *(Portfolio Showcase)*
- **GitHub**: https://github.com/NotSaM7/stock_sim
- **Tech Stack**: Python, FastAPI, React, TypeScript, Vite, Material UI, yfinance
- **Key Points**:
  - Built an Indian equity (NSE) paper-trading platform integrating real-time market data streams via yfinance, allowing users to execute simulated limit/market orders with virtual currency and zero capital exposure.
  - Engineered a client-side portfolio management engine rendering interactive line and candlestick charts to compute dynamic asset allocation, total position valuation, and real-time unrealized/realized P&L calculations.

---

## Technical Skills

- **Languages**: Python, SQL, Java, TypeScript, JavaScript
- **Frameworks & Libraries**: FastAPI, React, Node.js, LangGraph, LangChain (RAG), SQLAlchemy, Pandas, NumPy, Scikit-Learn, Matplotlib, Vite, Material UI
- **Databases**: PostgreSQL (pgvector), Supabase, MySQL, SQLite, MongoDB
- **APIs & Cloud**: REST APIs, Google Gemini API, Meta Cloud API, Vercel
- **Developer Tools**: Git, GitHub, Power BI, Tableau

---

## Education

- **Institution**: SRM Institute of Science and Technology - Ghaziabad
- **Degree**: Bachelor of Technology (B.Tech) in Computer Science and Engineering
- **Duration**: 2023 – 2027
- **CGPA**: 8.17 / 10.0
- **Relevant Coursework**: Data Structures & Algorithms, Database Management Systems (DBMS), Operating Systems, Object-Oriented Design & Programming (OOP), Computer Networks, Artificial Intelligence, Data Science, Data Mining & Analytics

---

## Certifications

1. **Tata Group - Data Analytics Job Simulation (Tata iQ)** (August 2026)
   - Conducted exploratory data analysis (EDA) and credit risk indicator modeling; architected an agentic AI delinquency recovery and collections strategy.
2. **NPTEL - Natural Language Processing (IIT)** (April 2026)
   - Completed rigorous curriculum covering tokenization, statistical language models, sequence-to-sequence networks, and transformer-based NLP pipelines.

---

## Extracurricular Activities

- **Competitive Programming & Technical Exploration**: Independently research quantitative trading strategies and financial markets beyond the academic curriculum.
- **Strategic Gaming & Esports**: Compete in multiplayer and strategy-based games requiring analytical thinking and fast decision-making under pressure.