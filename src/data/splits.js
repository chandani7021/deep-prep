// ---------------------------------------------------------------------------
// One subject per module.
// Modules that used to cover two or more subjects (e.g. "Caching & CDNs") are split here into
// separate modules, so each can be learned, tracked and finished on its own.
//
// Each part: id, title, t (indices of the original topics it keeps), optional add (extra topics),
// outcome, practice, links (indices of the original links; default all), designs / milestones.
// Hours are shared by topic count. Topic ids that already existed are kept, so progress stays.
// ---------------------------------------------------------------------------

export const SPLITS = {
  // ------------------------------------------------------------------ System design
  'sd-1': [
    { id: 'sd-framework', title: 'The interview framework & estimation', t: [0, 1, 2], links: [0, 1], outcome: 'Run the 7-step framework and do back-of-envelope estimates without notes.', practice: 'Write a one-page summary of the framework. Estimate storage and QPS for Twitter and WhatsApp.' },
    { id: 'sd-scaling', title: 'Scaling & load balancing', t: [3, 4], links: [], outcome: 'Explain horizontal scaling, stateless services and how load balancers spread traffic.', practice: 'Draw a stateless web tier behind an L7 load balancer and explain where sessions live.' },
  ],
  'sd-2': [
    { id: 'sd-caching', title: 'Caching', t: [0, 1, 2, 4], outcome: 'Choose a caching strategy and explain invalidation and stampedes.', practice: 'Add a cache to a design you know: what is cached, where, and how it is invalidated.' },
    { id: 'sd-cdn', title: 'CDNs', t: [3], links: [], add: ['When a CDN helps (static vs dynamic content)', 'Cache invalidation at the edge'], outcome: 'Explain push vs pull CDNs and when to put content at the edge.', practice: 'Explain how a CDN would serve images for an e-commerce site, including invalidation.' },
  ],
  'sd-3': [
    { id: 'sd-data-models', title: 'Data models: SQL vs NoSQL', t: [0], links: [0], add: ['Choosing a database from access patterns'], outcome: 'Pick a data model from the access patterns and defend it.', practice: 'For three products you use, say which database type you would pick and why.' },
    { id: 'sd-indexes', title: 'Database indexes', t: [1], links: [1], add: ['Covering indexes and index trade-offs on writes'], outcome: 'Explain B-tree vs LSM indexes and design a composite index.', practice: 'Design indexes for a “recent orders by user” query and explain the column order.' },
    { id: 'sd-replication', title: 'Replication', t: [2, 3], links: [0], outcome: 'Explain replication styles and replication lag.', practice: 'Read the DDIA (2nd ed.) replication chapter and summarize it in one page.' },
  ],
  'sd-4': [
    { id: 'sd-sharding', title: 'Sharding & partitioning', t: [0, 1], links: [0], outcome: 'Shard a dataset and handle hot partitions.', practice: 'Explain consistent hashing to a rubber duck in 3 minutes.' },
    { id: 'sd-consistency', title: 'CAP & consistency models', t: [2], links: [], add: ['Read-your-writes and monotonic reads'], outcome: 'Defend a consistency model for a given feature.', practice: 'For a bank balance and a like counter, pick a consistency model and justify it.' },
    { id: 'sd-queues', title: 'Message queues & streams', t: [3, 4], links: [1], outcome: 'Use a queue correctly: delivery guarantees and idempotency.', practice: 'Design an order pipeline with a queue and make the consumer idempotent.' },
  ],
  'sd-5': [
    { id: 'sd-api', title: 'API design', t: [0], links: [0, 1], designs: ['url-shortener'], add: ['Idempotent endpoints and error responses'], outcome: 'Design clean, versioned APIs with pagination.', practice: 'Design the URL shortener out loud in 45 minutes.' },
    { id: 'sd-realtime', title: 'Real-time communication', t: [3], links: [], add: ['Scaling WebSocket connections'], outcome: 'Choose between polling, WebSockets and SSE.', practice: 'Explain which transport you would use for chat, live scores and notifications.' },
    { id: 'sd-rate-limit', title: 'Rate limiting', t: [1], links: [0], designs: ['rate-limiter'], add: ['Distributed rate limiting with Redis'], outcome: 'Design a rate limiter and pick an algorithm.', practice: 'Design the rate limiter out loud in 45 minutes.' },
    { id: 'sd-ids', title: 'Unique ID generation', t: [2], links: [0], designs: ['unique-id'], add: ['Ordering and clock skew'], outcome: 'Generate unique, roughly ordered IDs at scale.', practice: 'Design the unique ID generator out loud in 30 minutes.' },
  ],
  'sd-6': [
    { id: 'sd-notifications', title: 'Design: notification system', t: [0, 1], links: [], designs: ['notification'], outcome: 'Design a fan-out notification system with retries and preferences.', practice: 'Design the notification system out loud. Rate your confidence 1–5.' },
    { id: 'sd-kv-store', title: 'Design: key-value store', t: [2, 3], links: [0], designs: ['kv-store'], outcome: 'Design a Dynamo-style key-value store.', practice: 'Design the key-value store out loud. Rate your confidence 1–5.' },
  ],
  'sd-7': [
    { id: 'sd-news-feed', title: 'Design: news feed', t: [0, 1], links: [], designs: ['news-feed'], outcome: 'Handle fan-out on write vs read and feed ranking.', practice: 'Design the news feed out loud in 45 minutes.' },
    { id: 'sd-chat', title: 'Design: chat system', t: [2, 3], links: [0], designs: ['chat'], outcome: 'Deliver messages in real time, in order, with offline sync.', practice: 'Design the chat system out loud in 45 minutes.' },
  ],
  'sd-8': [
    { id: 'sd-file-storage', title: 'Design: file storage (Dropbox)', t: [0, 1, 2], links: [0], designs: ['dropbox'], outcome: 'Design blob storage with chunking, sync and metadata.', practice: 'Design Dropbox. Draw the upload path and the read path separately.' },
    { id: 'sd-autocomplete', title: 'Design: search autocomplete', t: [3], links: [], designs: ['autocomplete'], add: ['Updating suggestions from new searches'], outcome: 'Design a low-latency typeahead.', practice: 'Design search autocomplete out loud in 30 minutes.' },
  ],
  'sd-9': [
    { id: 'sd-video', title: 'Design: video streaming', t: [0], links: [], designs: ['youtube'], add: ['Storage and CDN costs for video'], outcome: 'Design an upload, transcoding and streaming pipeline.', practice: 'Design YouTube out loud in 45 minutes.' },
    { id: 'sd-crawler', title: 'Design: web crawler', t: [1], links: [], designs: ['crawler'], add: ['Scaling crawlers across machines'], outcome: 'Crawl politely at scale without duplicates.', practice: 'Design a web crawler out loud in 45 minutes.' },
    { id: 'sd-booking', title: 'Design: ticket booking', t: [2, 3], links: [0], designs: ['ticketmaster'], outcome: 'Prevent double booking under heavy contention.', practice: 'Design Ticketmaster. Write exactly how you prevent double booking.' },
  ],
  'sd-10': [
    { id: 'sd-rag', title: 'Design: RAG search / support bot', t: [0], links: [0, 1], designs: ['rag-search'], add: ['Evaluating answer quality'], outcome: 'Design a RAG system with evaluation built in.', practice: 'Design a RAG-based support bot out loud, including the evaluation plan.' },
    { id: 'sd-llm-gateway', title: 'Design: LLM gateway', t: [1], links: [0, 1], designs: ['llm-gateway'], add: ['Fallbacks between models and providers'], outcome: 'Route, cache, rate-limit and track cost for LLM calls.', practice: 'Design an LLM gateway out loud in 45 minutes.' },
    { id: 'sd-recsys', title: 'Design: recommendation system', t: [2, 3], links: [0], designs: ['recsys'], outcome: 'Design candidate generation, ranking and evaluation.', practice: 'Design a recommendation system out loud in 45 minutes.' },
  ],
  'sd-11': [
    { id: 'sd-payments', title: 'Design: payment system', t: [0], links: [0], designs: ['payments'], add: ['Handling payment provider failures'], outcome: 'Design for correctness: idempotency, ledgers, reconciliation.', practice: 'Design the payment system out loud in 45 minutes.' },
    { id: 'sd-reliability', title: 'Reliability patterns', t: [1, 2, 3], links: [1], outcome: 'Design for failure: retries, circuit breakers, SLOs, multi-region.', practice: 'Do two mock design interviews and redo your weakest design.' },
  ],

  // ------------------------------------------------------------------ AI / ML
  'ai-2': [
    { id: 'ai-classification', title: 'Classification & regularization', t: [0, 1], links: [1], outcome: 'Build a classifier and control overfitting.', practice: 'Train a logistic regression in scikit-learn and tune regularization.' },
    { id: 'ai-evaluation', title: 'Model evaluation', t: [2, 3], links: [0], outcome: 'Choose the right metric and validation scheme for a problem.', practice: 'Report 3 metrics with cross-validation for your classifier and explain which matters most.' },
  ],
  'ai-3': [
    { id: 'ai-trees', title: 'Trees & ensembles', t: [0, 1, 2], links: [0, 1], outcome: 'Explain why gradient boosting wins on tabular data.', practice: 'Enter a Kaggle playground competition with a boosted model.' },
    { id: 'ai-unsupervised', title: 'Unsupervised learning', t: [3], links: [], add: ['Choosing the number of clusters', 'When to reduce dimensions'], outcome: 'Use k-means and PCA and explain what they find.', practice: 'Cluster a small dataset with k-means and visualize it with PCA.' },
  ],
  'ai-4': [
    { id: 'ai-neural-nets', title: 'Neural network basics', t: [0, 3], links: [1], outcome: 'Explain neurons, losses and optimizers.', practice: 'Watch the 3Blue1Brown series and explain gradient descent out loud.' },
    { id: 'ai-backprop', title: 'Backpropagation', t: [1, 2], links: [0], outcome: 'Build backprop from scratch and explain every line.', practice: 'Karpathy “Building micrograd”. Re-implement it without looking.' },
  ],
  'ai-5': [
    { id: 'ai-language-models', title: 'Language models from scratch', t: [0, 2], links: [0], outcome: 'Train a small character-level language model.', practice: 'Karpathy makemore parts 1–3.' },
    { id: 'ai-embeddings', title: 'Embeddings', t: [1], links: [0], add: ['Similarity search with embeddings'], outcome: 'Explain what embeddings capture and how similarity works.', practice: 'Embed 50 sentences and find the nearest neighbours of a few.' },
    { id: 'ai-tokenization', title: 'Tokenization', t: [3], links: [0], add: ['How tokens affect cost and context limits'], outcome: 'Explain BPE tokenization and its quirks.', practice: 'Karpathy’s tokenizer video; count tokens for a few prompts.' },
  ],
  'ai-6': [
    { id: 'ai-attention', title: 'Attention', t: [0, 1], links: [0], outcome: 'Explain self-attention and multi-head attention on a whiteboard.', practice: 'Read The Illustrated Transformer and redraw the attention diagram yourself.' },
    { id: 'ai-transformers', title: 'Transformers & training', t: [2, 3], links: [1], outcome: 'Explain a decoder-only transformer and how it is trained.', practice: 'Karpathy “Let’s build GPT”.' },
  ],
  'ai-7': [
    { id: 'ai-prompting', title: 'Prompt engineering', t: [0], links: [1], milestones: ['pick', 'baseline'], add: ['Few-shot examples and instructions', 'Testing prompts against examples'], outcome: 'Write prompts that give reliable, structured output.', practice: 'Pick a dataset for your project and build the no-retrieval baseline.' },
    { id: 'ai-rag', title: 'Retrieval-augmented generation (RAG)', t: [1, 2, 3], links: [0], milestones: ['ingest', 'embed', 'retrieve'], outcome: 'Ship a working RAG prototype that cites its sources.', practice: 'Build ingestion, embedding and retrieval with citations for your project.' },
  ],
  'ai-8': [
    { id: 'ai-evals', title: 'Evaluating LLM apps', t: [0, 1, 2], links: [0], milestones: ['evalset', 'evals', 'improve'], outcome: 'Measure quality with numbers.', practice: 'Build a 30–50 question golden set, measure, improve one thing, re-measure.' },
    { id: 'ai-finetuning', title: 'Fine-tuning', t: [3], links: [1], add: ['Preparing a fine-tuning dataset'], outcome: 'Decide between fine-tuning, RAG and prompting.', practice: 'Write a one-page decision for your project: would fine-tuning help? Why or why not?' },
  ],
  'ai-9': [
    { id: 'ai-agents', title: 'Agents & context engineering', t: [0, 1], links: [0, 1], outcome: 'Explain tool use, agent loops and what the model should see.', practice: 'Add one tool to your project (e.g. a search tool) and test it.' },
    { id: 'ai-cost', title: 'Choosing models: latency & cost', t: [2, 3], links: [], outcome: 'Pick a model and reduce latency and cost.', practice: 'Measure latency and cost per request for two models on your project.' },
    { id: 'ai-deploy', title: 'Deploying an LLM app', t: [5], links: [], milestones: ['ui'], add: ['Keeping API keys server-side'], outcome: 'Ship a model-backed app.', practice: 'Add a simple UI to your project and deploy it.' },
    { id: 'ai-safety', title: 'LLM safety & guardrails', t: [4], links: [2], add: ['Output validation and human review'], outcome: 'Explain hallucinations and defend against prompt injection.', practice: 'Try to break your own app with 5 prompt-injection attempts and fix what works.' },
  ],
  'ai-10': [
    { id: 'ai-ml-system-design', title: 'ML system design', t: [0, 1, 2, 3], outcome: 'Answer an ML system design round.', practice: 'Read the key chapters of Designing ML Systems and design one ML system out loud.' },
    { id: 'ai-project-story', title: 'Your project story', t: [], links: [], milestones: ['writeup', 'pitch'], add: ['Write-up: architecture, trade-offs and numbers', 'Pitch it in 2 minutes', 'Pitch it in 10 minutes'], outcome: 'Pitch your project in 2 and 10 minutes with numbers.', practice: 'Write the project write-up and rehearse both pitches out loud.' },
  ],

  // ------------------------------------------------------------------ DevOps
  'ops-1': [
    { id: 'ops-git', title: 'Git & branching workflows', t: [0, 1, 2, 4], links: [0, 1], milestones: ['repo'], outcome: 'Work with trunk-based development, PRs and releases.', practice: 'Put this tracker in a GitHub repo with branch protection and a PR template.' },
    { id: 'ops-dora', title: 'Measuring delivery (DORA)', t: [3], links: [2], add: ['How to improve each DORA metric'], outcome: 'Explain the four DORA metrics and how teams improve them.', practice: 'Estimate the DORA metrics for a team you know and pick one to improve.' },
  ],
  'ops-4': [
    { id: 'ops-cd', title: 'Continuous delivery & environments', t: [0, 4], links: [0], milestones: ['deploy'], outcome: 'Promote immutable builds through environments automatically.', practice: 'Deploy the tracker automatically on merge, with a preview deploy per PR.' },
    { id: 'ops-deploy-strategies', title: 'Deployment strategies & rollback', t: [1, 2, 3], links: [1], outcome: 'Choose between rolling, blue-green and canary, and roll back safely.', practice: 'Write how you would roll out a risky change with a canary and a feature flag.' },
  ],
  'ops-6': [
    { id: 'ops-iac', title: 'Infrastructure as code (Terraform)', t: [0, 1, 2, 4], links: [0, 1], milestones: ['iac'], outcome: 'Provision infrastructure with Terraform or OpenTofu.', practice: 'Write Terraform for a small setup and run plan in CI on PRs.' },
    { id: 'ops-gitops', title: 'GitOps', t: [3], links: [2], add: ['Drift detection and reconciliation'], outcome: 'Deploy by changing git, not by running commands.', practice: 'Set up Argo CD on your local cluster to deploy the tracker.' },
  ],
  'ops-8': [
    { id: 'ops-db-backups', title: 'Database backups & recovery', t: [0], links: [0, 1], milestones: ['backup'], add: ['Recovery time and recovery point objectives (RTO/RPO)'], outcome: 'Back up and restore a database, and know how long it takes.', practice: 'Back up your Postgres, delete a table, restore it, and write the runbook.' },
    { id: 'ops-db-ha', title: 'Database high availability & scaling', t: [1, 5], links: [0], outcome: 'Run replicas, fail over, and know when to shard.', practice: 'Set up a read replica locally and test a failover.' },
    { id: 'ops-db-performance', title: 'Database performance', t: [2, 3], links: [0], outcome: 'Find and fix slow queries and connection problems.', practice: 'Enable pg_stat_statements and fix your slowest query.' },
    { id: 'ops-db-access', title: 'Database access & credentials', t: [4], links: [0], add: ['Separate roles for apps, migrations and people'], outcome: 'Give each user and service only the access it needs.', practice: 'Create separate least-privilege roles for your app and migrations.' },
  ],
  'ops-9': [
    { id: 'ops-observability', title: 'Observability', t: [0, 1, 2, 3], links: [1, 2], milestones: ['observe'], outcome: 'Instrument a service with metrics, logs and traces.', practice: 'Add health checks, metrics and one dashboard to your API.' },
    { id: 'ops-sre', title: 'SRE: SLOs & incidents', t: [4, 5], links: [0], outcome: 'Define SLOs and run an incident well.', practice: 'Write an SLO and alert for your API, then a mock postmortem.' },
  ],
  'ops-10': [
    { id: 'ops-secrets', title: 'Secrets & access', t: [0, 1, 4, 5], links: [0], outcome: 'Keep secrets out of code and give least privilege to CI and agents.', practice: 'Remove long-lived secrets from the repo and restrict workflow permissions.' },
    { id: 'ops-supply-chain', title: 'Supply-chain security', t: [2, 3], links: [1], milestones: ['secure'], outcome: 'Scan dependencies, sign builds and know SLSA levels.', practice: 'Turn on Dependabot and code scanning for the repo.' },
  ],

  // ------------------------------------------------------------------ Product
  'product-6': [
    { id: 'product-sense', title: 'Product sense in interviews', t: [0, 1, 4], links: [1], outcome: 'Open with users and goals, and answer “how would you improve X?”.', practice: 'Answer “how would you improve Google Maps?” out loud in 10 minutes.' },
    { id: 'product-docs', title: 'Writing docs & showing impact', t: [2, 3], links: [0], outcome: 'Write a clear design doc and describe results in business terms.', practice: 'Rewrite the Result of 3 STAR stories in business terms.' },
  ],

  // ------------------------------------------------------------------ Fundamentals
  'fund-2': [
    { id: 'fund-tcp-udp', title: 'TCP and UDP', t: [0], add: ['When to choose UDP'], outcome: 'Compare TCP and UDP precisely.', practice: 'Read the High Performance Browser Networking chapter on TCP.' },
    { id: 'fund-http', title: 'HTTP versions', t: [2], add: ['Head-of-line blocking and multiplexing'], outcome: 'Explain what HTTP/2 and HTTP/3 changed and why.', practice: 'Open your browser’s network tab and find which HTTP version each request uses.' },
    { id: 'fund-tls', title: 'TLS & HTTPS', t: [1], add: ['What certificates prove and how they are checked'], outcome: 'Walk through a TLS handshake.', practice: 'Read the HPBN TLS chapter and draw the handshake.' },
  ],
  'fund-3': [
    { id: 'fund-transactions', title: 'Transactions & isolation', t: [0, 1], links: [0], outcome: 'Explain ACID and isolation anomalies with examples.', practice: 'Reproduce a non-repeatable read in Postgres with two terminals.' },
    { id: 'fund-indexes', title: 'Indexes & query plans', t: [2, 3], links: [1], outcome: 'Explain index internals and read a query plan.', practice: 'Run EXPLAIN on a slow query and fix it with an index.' },
    { id: 'fund-normalization', title: 'Normalization', t: [4], links: [], add: ['When to denormalize for reads'], outcome: 'Normalize a schema and know when to denormalize.', practice: 'Normalize a messy spreadsheet into tables.' },
  ],
  'fund-4': [
    { id: 'fund-processes', title: 'Processes & threads', t: [0], add: ['What a context switch costs'], outcome: 'Explain processes vs threads and context switching.', practice: 'Explain processes vs threads out loud in 2 minutes.' },
    { id: 'fund-sync', title: 'Synchronization & race conditions', t: [1, 2], outcome: 'Debug a race condition and explain locks vs semaphores.', practice: 'Write a tiny program with a race condition, then fix it two ways.' },
    { id: 'fund-async', title: 'Async I/O & the event loop', t: [3], add: ['Blocking vs non-blocking calls'], outcome: 'Explain how an event loop serves many connections.', practice: 'Explain how Node.js handles 10,000 connections on one thread.' },
  ],
  'fund-5': [
    { id: 'fund-memory', title: 'Virtual memory', t: [0], add: ['Page faults and swapping'], outcome: 'Explain virtual memory and paging.', practice: 'Draw the address translation path, including the TLB.' },
    { id: 'fund-cpu-cache', title: 'Memory hierarchy (CPU caches)', t: [3], add: ['Cache-friendly code'], outcome: 'Explain why memory access patterns affect speed.', practice: 'Time summing a matrix row by row vs column by column.' },
    { id: 'fund-scheduling', title: 'CPU scheduling', t: [1], add: ['Fairness vs throughput'], outcome: 'Compare common scheduling algorithms.', practice: 'Explain round-robin vs priority scheduling with an example.' },
    { id: 'fund-deadlocks', title: 'Deadlocks', t: [2], add: ['Lock ordering in real code'], outcome: 'Explain the four deadlock conditions and how to prevent them.', practice: 'Write a two-thread deadlock, then fix it with lock ordering.' },
  ],
  'fund-6': [
    { id: 'fund-solid', title: 'SOLID principles', t: [0], links: [0], add: ['Spotting SOLID violations in real code'], outcome: 'Apply SOLID to real code.', practice: 'Refactor one class from your own code to follow SOLID better.' },
    { id: 'fund-patterns', title: 'Design patterns', t: [1], links: [1], add: ['When a pattern is overkill'], outcome: 'Use common patterns where they help.', practice: 'Find one place in your code where strategy or observer would simplify it.' },
    { id: 'fund-lld-intro', title: 'Intro to low-level design', t: [2], links: [1], outcome: 'Do a basic LLD problem out loud.', practice: 'Do one LLD problem out loud: parking lot or LRU cache, with code.' },
    { id: 'fund-testing', title: 'Testing strategy', t: [3], add: ['What makes a test flaky'], outcome: 'Plan unit and integration tests for a feature.', practice: 'Write unit and integration tests for one feature you built.' },
    { id: 'fund-ai-code-review', title: 'Reviewing AI-generated code', t: [4], links: [2], add: ['Checking AI code for security and edge cases'], outcome: 'Review AI-written code before it reaches production.', practice: 'Ask an AI tool to write a function, then review it and list every issue you find.' },
  ],
  'fund-8': [
    { id: 'fund-stories-2', title: 'Behavioral stories, part 2', t: [0, 1], outcome: 'All STAR stories ready, plus good questions for the interviewer.', practice: 'Write the remaining STAR stories, including the product decision one.' },
    { id: 'fund-mocks', title: 'Mock interviews', t: [2], links: [0, 1], add: ['Do a mock with a stranger'], outcome: 'Two mock interviews done, with feedback acted on.', practice: 'Do two mock interviews (peer or interviewing.io) and log them.' },
  ],

  // ------------------------------------------------------------------ Language
  'lang-3': [
    { id: 'lang-memory', title: 'Memory management', t: [0, 1, 2], outcome: 'Explain how your runtime allocates and frees memory.', practice: 'Find (or create) a memory leak in a small program and fix it.' },
    { id: 'lang-performance', title: 'Profiling & performance', t: [3], add: ['Reading a flame graph'], outcome: 'Profile code and find the real hotspot.', practice: 'Profile one slow script and write down the hotspot and the fix.' },
  ],
  'lang-5': [
    { id: 'lang-testing', title: 'Testing in your language', t: [0], add: ['Table-driven or parameterized tests'], outcome: 'Write clean unit tests with mocks and fixtures.', practice: 'Add tests to one of your machine-coding solutions.' },
    { id: 'lang-tooling', title: 'Tooling & packaging', t: [1, 2, 3], outcome: 'Set up linting, dependencies and builds like a senior engineer.', practice: 'Create a template repo with tests, lint and CI to reuse in machine-coding rounds.' },
  ],

  // ------------------------------------------------------------------ LLD
  'lld-1': [
    { id: 'lld-oop', title: 'OOP & SOLID, applied', t: [0, 1], links: [1], outcome: 'Model a real problem as classes with clear responsibilities.', practice: 'Design a library management system’s classes in 30 minutes.' },
    { id: 'lld-approach', title: 'The LLD round approach & UML', t: [2, 3], links: [0], outcome: 'Run an LLD round step by step and draw quick diagrams.', practice: 'Do one LLD problem following the approach, timed at 45 minutes.' },
  ],
  'lld-2': [
    { id: 'lld-creational', title: 'Creational patterns', t: [0], add: ['Dependency injection instead of singletons'], outcome: 'Use factory and builder well, and avoid singleton traps.', practice: 'Refactor object creation in one of your designs with a factory or builder.' },
    { id: 'lld-behavioral', title: 'Behavioral patterns', t: [1], add: ['Picking the right behavioral pattern'], outcome: 'Use strategy, observer and state where they help.', practice: 'Design a vending machine with the state pattern.' },
    { id: 'lld-structural', title: 'Structural patterns', t: [2], add: ['Wrapping third-party APIs'], outcome: 'Use adapter, decorator and facade where they help.', practice: 'Wrap a third-party payment API behind an adapter.' },
  ],
  'lld-3': ['Parking lot', 'Elevator system', 'Expense sharing (Splitwise)', 'Movie ticket booking', 'LRU / LFU cache', 'Logger / rate limiter (in-memory)'].map((name, i) => ({
    id: `lld-${['parking', 'elevator', 'splitwise', 'booking', 'cache', 'logger'][i]}`,
    title: `LLD: ${name}`, t: [i], links: [0],
    add: [`${name}: requirements and entities`, `${name}: class diagram`, `${name}: key methods and edge cases`],
    outcome: `Design ${name.toLowerCase()} in 45 minutes.`,
    practice: `Design ${name.toLowerCase()} out loud, timed. Rate yourself and note what to improve.`,
  })),

  // ------------------------------------------------------------------ SQL
  'sql-2': [
    { id: 'sql-window', title: 'Window functions', t: [0, 1], links: [0], outcome: 'Solve ranking and running-total questions quickly.', practice: 'Do 10 window-function problems from LeetCode SQL 50 or DataLemur.' },
    { id: 'sql-cte', title: 'CTEs & pivoting', t: [2, 3], links: [1], outcome: 'Structure complex queries with CTEs and conditional aggregation.', practice: 'Rewrite 3 nested queries as CTEs, and pivot one table with CASE.' },
  ],
  'sql-4': [
    { id: 'sql-modeling', title: 'Schema design', t: [0], add: ['Choosing primary keys'], outcome: 'Design a schema from requirements.', practice: 'Design the schema for this tracker.' },
    { id: 'sql-metrics', title: 'Metrics queries & live SQL rounds', t: [1, 2], links: [0], outcome: 'Answer product-metrics questions in SQL, out loud.', practice: 'Write SQL for weekly active users and 7-day retention.' },
  ],

  // ------------------------------------------------------------------ Frontend
  'fe-2': [
    { id: 'fe-rendering', title: 'How browsers render pages', t: [0], links: [1], add: ['Reflow vs repaint'], outcome: 'Describe the critical rendering path.', practice: 'Record a performance trace of a page and identify layout and paint.' },
    { id: 'fe-dom-events', title: 'DOM events', t: [1], links: [0], add: ['Custom events'], outcome: 'Use bubbling, capturing and delegation correctly.', practice: 'Build a todo app with vanilla JS using event delegation.' },
    { id: 'fe-storage', title: 'Browser storage & service workers', t: [2], links: [0], add: ['Offline caching with a service worker'], outcome: 'Choose the right browser storage.', practice: 'Make your todo app keep its data with localStorage, then IndexedDB.' },
    { id: 'fe-security', title: 'Web security', t: [3], links: [0], add: ['Safe handling of user-generated HTML'], outcome: 'Prevent XSS and CSRF, and configure CORS and CSP.', practice: 'Audit your todo app for XSS and fix what you find.' },
  ],
  'fe-4': [
    { id: 'fe-react', title: 'React rendering & hooks', t: [0, 1], links: [0, 1], outcome: 'Explain React rendering and use hooks correctly.', practice: 'Build an autocomplete with debounced fetching and keyboard navigation.' },
    { id: 'fe-state', title: 'State management', t: [2], links: [0], add: ['When local state is enough'], outcome: 'Pick the right state approach for a feature.', practice: 'Move server data in a small app to a server-state library and compare.' },
    { id: 'fe-ssr', title: 'Server rendering & server components', t: [3], links: [0], add: ['When to render on the server'], outcome: 'Explain SSR, hydration and server components.', practice: 'Build one page with server rendering and measure load time.' },
  ],
  'fe-6': [
    { id: 'fe-a11y', title: 'Accessibility', t: [0, 1], links: [0], outcome: 'Ship components that work with a keyboard and a screen reader.', practice: 'Make your autocomplete fully keyboard and screen-reader accessible.' },
    { id: 'fe-testing', title: 'Frontend testing', t: [2], links: [1, 2], add: ['What to test in a component'], outcome: 'Test components and full user flows.', practice: 'Add component tests and one end-to-end test to your app.' },
  ],

  // ------------------------------------------------------------------ Mobile
  'mob-3': [
    { id: 'mob-networking', title: 'Networking on mobile', t: [0], add: ['Handling slow and offline networks in the UI'], outcome: 'Fetch data reliably on flaky connections.', practice: 'Add pagination and retries to your app’s list screen.' },
    { id: 'mob-offline', title: 'Offline-first & sync', t: [1, 2], links: [0], outcome: 'Design offline-first data with sync and conflict handling.', practice: 'Cache the list locally and sync changes when back online.' },
    { id: 'mob-push', title: 'Push notifications', t: [3], add: ['Permission prompts and notification channels'], outcome: 'Send and handle push notifications properly.', practice: 'Add a push notification to your app and handle tapping it.' },
  ],
  'mob-4': [
    { id: 'mob-performance', title: 'Mobile performance', t: [0, 3], links: [0], outcome: 'Keep an app fast on old and new devices.', practice: 'Measure your app’s cold start and fix one slow path.' },
    { id: 'mob-releases', title: 'Release management', t: [1], links: [], add: ['App store review and hotfixes'], outcome: 'Ship safely with staged rollouts and flags.', practice: 'Write a release checklist with staged rollout and rollback steps.' },
    { id: 'mob-monitoring', title: 'Crash reporting & analytics', t: [2], links: [], add: ['Choosing which events to track'], outcome: 'Know when your app breaks and how people use it.', practice: 'Add crash reporting to your app and trigger a test crash.' },
  ],

  // ------------------------------------------------------------------ Getting hired
  'car-4': [
    { id: 'car-debugging', title: 'Code reading & debugging rounds', t: [0, 1], links: [0, 1], outcome: 'Find and fix a bug in unfamiliar code while explaining your steps.', practice: 'Fix a “good first issue” in an open-source repo, narrating your process.' },
    { id: 'car-code-review', title: 'Code review rounds', t: [2], links: [], add: ['Giving feedback on someone else’s pull request'], outcome: 'Review code for correctness, design and tests, kindly.', practice: 'Review an open pull request on GitHub and write your comments.' },
  ],
}

/** Apply the splits to an area's module list (topics may be strings or [id, text]). */
export function applySplits(mods) {
  const out = []
  for (const m of mods) {
    const parts = SPLITS[m.id]
    if (!parts) { out.push(m); continue }
    const counts = parts.map((p) => p.t.length + (p.add?.length || 0))
    const total = counts.reduce((a, b) => a + b, 0) || 1
    parts.forEach((p, i) => {
      const keep = p.t.map((k) => m.topics[k])
      const extra = (p.add || []).map((text, j) => (Array.isArray(m.topics[0]) ? [`${p.id}.x${j + 1}`, text] : text))
      out.push({
        id: p.id,
        title: p.title,
        hours: Math.max(1, Math.round((m.hours * counts[i]) / total)),
        outcome: p.outcome || m.outcome,
        topics: [...keep, ...extra],
        practice: p.practice || m.practice,
        links: p.links ? p.links.map((k) => m.links[k]).filter(Boolean) : m.links,
        ...(p.designs ? { designs: p.designs } : {}),
        ...(p.milestones ? { milestones: p.milestones } : {}),
        ...(m.patterns ? { patterns: m.patterns } : {}),
      })
    })
  }
  return out
}

/** Old module id -> new module ids, so a module you already marked done stays done. */
export const SPLIT_IDS = Object.fromEntries(Object.entries(SPLITS).map(([id, parts]) => [id, parts.map((p) => p.id)]))
