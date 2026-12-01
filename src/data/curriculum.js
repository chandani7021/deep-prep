// ---------------------------------------------------------------------------
// Curriculum: an ordered list of modules per area.
// buildPlan() spreads each area's modules across however many weeks you pick.
//
// Module fields
//   id, title       stable id + short name
//   outcome         what you can do when the module is done
//   topics          what to learn (strings; DevOps uses [id, text] so they can be checked off)
//   practice        hands-on work for the week
//   links           best resources for this module: [title, url]
//   patterns        (DSA) pattern ids from problems.js scheduled with this module
//   designs         (System design) practice design ids from content.js
//   milestones      (AI/ML, DevOps) project milestone ids
//   hours           rough effort at the default pace
// ---------------------------------------------------------------------------

import { EXTRA_AREAS, EXTRA_CURRICULUM, EXTRA_REVIEW, RECOMMENDED_ORDER, ROLES, orderTracks } from './areas-extra.js'
import { SPLIT_IDS, applySplits } from './splits.js'

const CORE_AREAS = [
  { id: 'dsa', name: 'DSA', blurb: 'Patterns, ~150 LeetCode problems, spaced repetition' },
  { id: 'sd', name: 'System design', blurb: 'Building blocks, then 16 full designs out loud' },
  { id: 'ai', name: 'AI/ML', blurb: 'Classic ML → deep learning → LLM apps, plus a RAG project' },
  { id: 'ops', name: 'DevOps & delivery', blurb: 'CI/CD, deployment, Kubernetes, IaC, database DevOps' },
  { id: 'product', name: 'Product thinking', blurb: 'Users, metrics, experiments, prioritization, product sense' },
  { id: 'fund', name: 'Fundamentals', blurb: 'Networking, OS, databases, code design, behavioral' },
]
const ORDER = ['dsa', 'sd', 'lang', 'lld', 'sql', 'fe', 'mobile', 'ai', 'ops', 'product', 'fund', 'career']
export const AREAS = ORDER.map((id) => [...CORE_AREAS, ...EXTRA_AREAS].find((a) => a.id === id))
export const AREA_IDS = AREAS.map((a) => a.id)
/** Areas a brand-new plan starts with (the generalist preset). */
export const DEFAULT_TRACKS = ROLES.find((r) => r.id === 'generalist').tracks
export { ROLES, RECOMMENDED_ORDER, orderTracks }

const CORE_CURRICULUM = {
  // ------------------------------------------------------------------ DSA
  // One module per pattern, so each can be tracked and finished on its own.
  dsa: [
    {
      id: 'dsa-arrays-hashing', title: 'Arrays & hashing', hours: 5, patterns: ['arrays-hashing'],
      outcome: 'Reach for a hash map or set within a minute of reading a problem.',
      topics: ['Hash map / set for O(1) lookup', 'Counting and grouping by a computed key', 'Frequency counting and bucket sort', 'Big-O of every solution, said out loud'],
      practice: 'Solve the Arrays & Hashing problems. Write each solution twice: brute force, then optimal.',
      links: [['NeetCode roadmap', 'https://neetcode.io/roadmap'], ['Big-O cheat sheet', 'https://www.bigocheatsheet.com/']],
    },
    {
      id: 'dsa-two-pointers', title: 'Two pointers', hours: 3, patterns: ['two-pointers'],
      outcome: 'Move two pointers toward each other confidently on sorted input.',
      topics: ['Opposite-end pointers on sorted input', 'Sort first when order does not matter (3Sum)', 'Skipping duplicates without missing answers'],
      practice: 'Solve the Two Pointers problems. For each, say why moving that pointer is safe.',
      links: [['Tech Interview Handbook: arrays', 'https://www.techinterviewhandbook.org/algorithms/array/']],
    },
    {
      id: 'dsa-sliding-window', title: 'Sliding window', hours: 4, patterns: ['sliding-window'],
      outcome: 'Write the expand/shrink window template from memory.',
      topics: ['Fixed-size vs variable-size window', 'Expand right, shrink left while invalid', 'Window state with a counter or map'],
      practice: 'Solve the Sliding Window problems. Keep a one-line template in your notes.',
      links: [['Sliding window patterns (LeetCode discuss)', 'https://leetcode.com/discuss/study-guide/1773891/sliding-window-technique-and-question-bank']],
    },
    {
      id: 'dsa-stack', title: 'Stack & monotonic stack', hours: 4, patterns: ['stack'],
      outcome: 'Use a stack for matching problems and a monotonic stack for next greater/smaller.',
      topics: ['Valid-parentheses style matching', 'Monotonic stack for next greater / smaller element', 'Stack-based expression evaluation'],
      practice: 'Solve the Stack problems. Trace the stack contents on paper for the monotonic ones.',
      links: [['Tech Interview Handbook: stack', 'https://www.techinterviewhandbook.org/algorithms/stack/']],
    },
    {
      id: 'dsa-binary-search', title: 'Binary search', hours: 4, patterns: ['binary-search'],
      outcome: 'Binary search on arrays and on the answer space without off-by-one bugs.',
      topics: ['Lower/upper bound template (lo < hi)', 'Binary search on a rotated array', 'Binary search on the answer space'],
      practice: 'Solve the Binary Search problems. Write the loop invariant as a comment each time.',
      links: [['Binary search template (LeetCode)', 'https://leetcode.com/discuss/study-guide/786126/python-powerful-ultimate-binary-search-template-solved-many-problems']],
    },
    {
      id: 'dsa-linked-list', title: 'Linked list & fast/slow pointers', hours: 4, patterns: ['linked-list'],
      outcome: 'Reverse, merge and reorder lists without losing nodes.',
      topics: ['Reverse a list (iterative and recursive)', 'Merge and reorder lists with a dummy head', 'Fast/slow pointers: cycle and middle'],
      practice: 'Solve the Linked List problems. Draw the pointers on paper for every one.',
      links: [['VisuAlgo: linked lists', 'https://visualgo.net/en/list']],
    },
    {
      id: 'dsa-prefix-sum', title: 'Prefix sums & first timed sessions', hours: 6, patterns: ['prefix-sum'],
      outcome: 'Use prefix sums for range queries, and solve a medium in 25 minutes under a timer.',
      topics: ['1-D and 2-D prefix sums', 'Prefix sum + hash map (subarray sum = k)', 'Difference arrays for range updates', 'Timed practice: 25 minutes per medium'],
      practice: 'Solve the Prefix Sum problems, then one 90-minute timed set of 3 mixed problems.',
      links: [['LeetCode weekly contest', 'https://leetcode.com/contest/']],
    },
    {
      id: 'dsa-trees', title: 'Trees (DFS & BFS)', hours: 10, patterns: ['trees'],
      outcome: 'Pick DFS or BFS on purpose and write both recursively and iteratively.',
      topics: ['Pre/in/post-order DFS', 'Level-order BFS with a queue', 'Return values up the recursion (height, diameter)', 'BST properties and validation', 'Lowest common ancestor', 'Serialize / deserialize'],
      practice: 'Solve the Trees problems. For three of them, write both the recursive and iterative version.',
      links: [['VisuAlgo: BST', 'https://visualgo.net/en/bst'], ['Tech Interview Handbook: trees', 'https://www.techinterviewhandbook.org/algorithms/tree/']],
    },
    {
      id: 'dsa-tries', title: 'Tries', hours: 4, patterns: ['tries'],
      outcome: 'Implement a trie with insert, search and prefix search in 10 minutes.',
      topics: ['Trie node structure (map vs array of 26)', 'Prefix search and autocomplete', 'Trie + DFS (word search II)'],
      practice: 'Solve the Tries problems. Implement the trie from scratch each time.',
      links: [['Trie (Wikipedia)', 'https://en.wikipedia.org/wiki/Trie']],
    },
    {
      id: 'dsa-heap', title: 'Heaps & top-K', hours: 6, patterns: ['heap'],
      outcome: 'Know when a heap beats sorting, and use two heaps for running medians.',
      topics: ['Min-heap vs max-heap', 'Top-K with a size-K heap', 'Merge K sorted lists', 'Two heaps for the median', 'Scheduling with a heap'],
      practice: 'Solve the Heap problems. State the time complexity before coding each one.',
      links: [['VisuAlgo: heap', 'https://visualgo.net/en/heap']],
    },
    {
      id: 'dsa-backtracking', title: 'Backtracking', hours: 8, patterns: ['backtracking'],
      outcome: 'Write choose / explore / un-choose for subsets, permutations and combinations.',
      topics: ['Draw the decision tree before coding', 'Subsets, permutations, combinations', 'Pruning and skipping duplicates', 'Grid backtracking (word search, N-Queens)'],
      practice: 'Solve the Backtracking problems. Draw the recursion tree for the first two.',
      links: [['Backtracking template (LeetCode)', 'https://leetcode.com/problems/permutations/solutions/18239/a-general-approach-to-backtracking-questions-in-java-subsets-permutations-combination-sum-palindrome-partioning/']],
    },
    {
      id: 'dsa-graphs', title: 'Graphs (BFS/DFS, topological sort)', hours: 6, patterns: ['graphs'],
      outcome: 'Model a problem as a graph and choose BFS, DFS or topological sort.',
      topics: ['Adjacency list vs matrix vs grid', 'BFS for shortest path in unweighted graphs', 'DFS for islands / connected components', 'Topological sort (Kahn’s algorithm) and cycle detection'],
      practice: 'Solve the Graphs problems. Say which graph type each one is before coding.',
      links: [['VisuAlgo: graph traversal', 'https://visualgo.net/en/dfsbfs'], ['Tech Interview Handbook: graphs', 'https://www.techinterviewhandbook.org/algorithms/graph/']],
    },
    {
      id: 'dsa-union-find', title: 'Union-find', hours: 4, patterns: ['union-find'],
      outcome: 'Implement union-find with path compression and use it for connectivity.',
      topics: ['Union-find with path compression and union by rank', 'Counting components and detecting cycles', 'When union-find beats BFS/DFS'],
      practice: 'Solve the Union-Find problems. Write the class from memory each time.',
      links: [['CP-Algorithms: disjoint set union', 'https://cp-algorithms.com/data_structures/disjoint_set_union.html']],
    },
    {
      id: 'dsa-dp-1d', title: '1-D dynamic programming', hours: 10, patterns: ['dp-1d'],
      outcome: 'Go from recursion → memoization → bottom-up table on any 1-D DP.',
      topics: ['Define the state and recurrence in words first', 'Top-down memoization', 'Bottom-up tabulation and space optimization', 'Classic shapes: climbing stairs, house robber, LIS, word break'],
      practice: 'Solve the 1-D DP problems. Write the recurrence as a comment before any code.',
      links: [['DP patterns (LeetCode discuss)', 'https://leetcode.com/discuss/study-guide/458695/dynamic-programming-patterns'], ['MIT 6.006 DP lectures', 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/']],
    },
    {
      id: 'dsa-dp-2d', title: '2-D dynamic programming', hours: 6, patterns: ['dp-2d'],
      outcome: 'Handle grid and two-string DP tables.',
      topics: ['Grid paths', 'Edit distance and LCS', 'Knapsack shapes'],
      practice: 'Solve the 2-D DP problems. Fill the first rows of each table by hand.',
      links: [['DP patterns (LeetCode discuss)', 'https://leetcode.com/discuss/study-guide/458695/dynamic-programming-patterns']],
    },
    {
      id: 'dsa-greedy', title: 'Greedy', hours: 4, patterns: ['greedy'],
      outcome: 'Justify when a greedy choice is safe.',
      topics: ['Greedy choice and the exchange argument', 'Jump game and gas station style problems', 'Greedy vs DP: how to tell'],
      practice: 'Solve the Greedy problems. For each, write one sentence on why the greedy choice is safe.',
      links: [['CP-Algorithms', 'https://cp-algorithms.com/']],
    },
    {
      id: 'dsa-intervals', title: 'Intervals', hours: 3, patterns: ['intervals'],
      outcome: 'Merge, insert and schedule intervals cleanly.',
      topics: ['Sort by start, then merge', 'Insert an interval', 'Meeting rooms with a heap'],
      practice: 'Solve the Intervals problems. Draw them on a number line first.',
      links: [['Tech Interview Handbook: interval', 'https://www.techinterviewhandbook.org/algorithms/interval/']],
    },
    {
      id: 'dsa-math-bits', title: 'Math, matrix & bits', hours: 2, patterns: ['math-bits'],
      outcome: 'Handle bit tricks and matrix traversal questions.',
      topics: ['XOR tricks and bit counting', 'Matrix rotation and spiral order', 'Overflow and modular arithmetic basics'],
      practice: 'Solve the Math, Matrix & Bits problems.',
      links: [['Tech Interview Handbook: binary', 'https://www.techinterviewhandbook.org/algorithms/binary/']],
    },
    {
      id: 'dsa-weighted-graphs', title: 'Weighted graphs (Dijkstra, MST)', hours: 3, patterns: ['adv-graphs'],
      outcome: 'Run Dijkstra with a heap and build a minimum spanning tree.',
      topics: ['Dijkstra with a heap', 'Prim / Kruskal for MST', 'When BFS is enough vs when you need Dijkstra'],
      practice: 'Solve the Weighted Graphs problems, then clear your review queue.',
      links: [['CP-Algorithms: Dijkstra', 'https://cp-algorithms.com/graph/dijkstra.html']],
    },
    {
      id: 'dsa-stretch', title: 'Stretch: volume for top companies', hours: 15,
      outcome: 'Handle unseen hards and company-style twists. Needed mainly for the most selective companies.',
      topics: ['Extend to the NeetCode 250 list', 'Weekly LeetCode contests for speed under pressure', 'Company-tagged problems for your target companies', 'Advanced topics: segment trees, monotonic deque, bitmask DP (only if targeting top-tier)'],
      practice: 'Add 50–100 problems beyond this list (use “Add your own problem” on the DSA page) and do 4 contests.',
      links: [['NeetCode practice (NeetCode 250)', 'https://neetcode.io/practice'], ['LeetCode contests', 'https://leetcode.com/contest/']],
    },
  ],

  // ------------------------------------------------------------------ System design
  sd: [
    {
      id: 'sd-1', title: 'The framework & scaling basics', hours: 6,
      outcome: 'Run the 7-step framework and do back-of-envelope estimates without notes.',
      topics: ['Requirements → estimates → API → data model → high level → deep dive → trade-offs', 'QPS, storage and bandwidth estimation', 'Latency numbers every engineer should know', 'Vertical vs horizontal scaling, stateless services', 'Load balancers: L4 vs L7, algorithms, health checks'],
      practice: 'Write a one-page summary of the framework. Estimate storage and QPS for Twitter and for WhatsApp.',
      links: [['Hello Interview: delivery framework', 'https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery'], ['Latency numbers', 'https://gist.github.com/jboner/2841832']],
    },
    {
      id: 'sd-2', title: 'Caching & CDNs', hours: 5,
      outcome: 'Choose a caching strategy and explain invalidation and stampedes.',
      topics: ['Cache-aside, write-through, write-back', 'Eviction: LRU, LFU, TTLs', 'Cache stampede and hot keys', 'CDN push vs pull, edge caching', 'Redis data structures you would actually use'],
      practice: 'Add a cache layer to a design you know. Write where it sits, what is cached, and how it is invalidated.',
      links: [['System Design Primer: cache', 'https://github.com/donnemartin/system-design-primer#cache'], ['Redis docs: data types', 'https://redis.io/docs/latest/develop/data-types/']],
    },
    {
      id: 'sd-3', title: 'Databases: models, indexes, replication', hours: 6,
      outcome: 'Pick SQL vs NoSQL from access patterns and explain replication lag.',
      topics: ['Relational vs document vs key-value vs wide-column vs graph', 'B-tree vs LSM-tree indexes, composite indexes', 'Leader-follower, multi-leader and leaderless replication', 'Read replicas and read-your-writes'],
      practice: 'Read the DDIA (2nd ed.) chapters on data models, storage and replication. Summarize each in one page with a diagram.',
      links: [['Designing Data-Intensive Applications', 'https://dataintensive.net/'], ['Use The Index, Luke', 'https://use-the-index-luke.com/']],
    },
    {
      id: 'sd-4', title: 'Sharding, consistency & queues', hours: 6,
      outcome: 'Shard a dataset, defend a consistency model and use a queue correctly.',
      topics: ['Hash vs range partitioning, consistent hashing', 'Hot partitions and resharding', 'CAP and PACELC; strong vs eventual consistency; quorums', 'Kafka vs SQS/RabbitMQ; at-least-once and idempotency', 'Outbox pattern and exactly-once myths'],
      practice: 'Read the DDIA (2nd ed.) chapters on sharding and consistency (skim). Explain consistent hashing to a rubber duck in 3 minutes.',
      links: [['Consistent hashing (ByteByteGo)', 'https://bytebytego.com/courses/system-design-interview/design-consistent-hashing'], ['Kafka docs: design', 'https://kafka.apache.org/documentation/#design']],
    },
    {
      id: 'sd-5', title: 'APIs, rate limiting & IDs', hours: 6, designs: ['url-shortener', 'rate-limiter', 'unique-id'],
      outcome: 'Design your first three systems end to end in 45 minutes each.',
      topics: ['REST vs gRPC vs GraphQL; pagination and versioning', 'Token bucket, leaky bucket, sliding window', 'Snowflake IDs vs UUIDs vs ticket servers', 'Polling, long polling, WebSockets, SSE'],
      practice: 'Design the URL shortener, rate limiter and unique ID generator out loud, timed.',
      links: [['System Design Interview Vol. 1, ch. 4, 7, 8', 'https://bytebytego.com/'], ['Hello Interview: URL shortener', 'https://www.hellointerview.com/learn/system-design/problem-breakdowns/bitly']],
    },
    {
      id: 'sd-6', title: 'Notifications & key-value stores', hours: 6, designs: ['notification', 'kv-store'],
      outcome: 'Design fan-out systems and a Dynamo-style store.',
      topics: ['Push vs pull delivery, retries, dedup', 'Template, preference and rate-limit services', 'Dynamo: partitioning, replication, vector clocks, hinted handoff', 'Gossip and failure detection'],
      practice: 'Design both systems out loud. Rate your confidence 1–5 on the System design page.',
      links: [['Amazon Dynamo paper', 'https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf']],
    },
    {
      id: 'sd-7', title: 'News feed & chat', hours: 6, designs: ['news-feed', 'chat'],
      outcome: 'Handle fan-out-on-write vs read and real-time delivery at scale.',
      topics: ['Fan-out on write vs read; celebrity problem', 'Feed ranking and caching', 'WebSocket gateways and presence', 'Message ordering, delivery receipts, offline sync'],
      practice: 'Design both systems out loud, then redo whichever felt weaker the next day.',
      links: [['Hello Interview: WhatsApp', 'https://www.hellointerview.com/learn/system-design/problem-breakdowns/whatsapp']],
    },
    {
      id: 'sd-8', title: 'File storage & autocomplete', hours: 6, designs: ['dropbox', 'autocomplete'],
      outcome: 'Design blob storage with chunking and a low-latency typeahead.',
      topics: ['Chunking, dedup and resumable uploads', 'Presigned URLs and object storage', 'Sync conflicts and metadata DB', 'Trie vs precomputed top-K for autocomplete'],
      practice: 'Design both systems. Draw the upload path and the read path separately.',
      links: [['Hello Interview: Dropbox', 'https://www.hellointerview.com/learn/system-design/problem-breakdowns/dropbox']],
    },
    {
      id: 'sd-9', title: 'Video, crawlers & bookings', hours: 8, designs: ['youtube', 'crawler', 'ticketmaster'],
      outcome: 'Handle large media pipelines, politeness at scale, and contention for scarce seats.',
      topics: ['Transcoding pipeline and adaptive bitrate streaming', 'URL frontier, politeness, dedup in crawlers', 'Seat reservation with locks / TTL holds', 'Virtual waiting rooms for traffic spikes'],
      practice: 'Design all three. For Ticketmaster, write how you prevent double booking.',
      links: [['Hello Interview: Ticketmaster', 'https://www.hellointerview.com/learn/system-design/problem-breakdowns/ticketmaster']],
    },
    {
      id: 'sd-10', title: 'AI & ML systems', hours: 8, designs: ['rag-search', 'llm-gateway', 'recsys'],
      outcome: 'Design LLM-powered and recommendation systems with evaluation built in.',
      topics: ['RAG architecture: ingestion, embeddings, vector index, reranking', 'LLM gateway: routing, caching, rate limits, cost tracking', 'Candidate generation → ranking → re-ranking', 'Online vs offline evaluation, feedback loops'],
      practice: 'Design all three out loud. Include an evaluation plan in each.',
      links: [['Generative AI System Design Interview', 'https://bytebytego.com/courses/genai-system-design-interview/introduction-and-overview'], ['Eugene Yan: patterns for LLM systems', 'https://eugeneyan.com/writing/llm-patterns/']],
    },
    {
      id: 'sd-11', title: 'Payments, reliability & mock designs', hours: 8, designs: ['payments'],
      outcome: 'Design for correctness under failure and pass a full mock design round.',
      topics: ['Idempotency keys, double-entry ledgers, reconciliation', 'Retries with backoff, circuit breakers, bulkheads', 'SLOs, error budgets and graceful degradation', 'Multi-region active-active vs active-passive'],
      practice: 'Design the payment system, then do two mock design interviews and redo your weakest design.',
      links: [['System Design Interview Vol. 2: payments', 'https://bytebytego.com/'], ['Google SRE book: handling overload', 'https://sre.google/sre-book/handling-overload/']],
    },
  ],

  // ------------------------------------------------------------------ AI / ML
  ai: [
    {
      id: 'ai-1', title: 'ML foundations: regression', hours: 8,
      outcome: 'Derive and code linear regression with gradient descent.',
      topics: ['Supervised vs unsupervised learning', 'Linear regression and the cost function', 'Gradient descent and learning rate', 'Feature scaling'],
      practice: 'ML Specialization Course 1, weeks 1–2. Implement gradient descent in NumPy.',
      links: [['Machine Learning Specialization', 'https://www.coursera.org/specializations/machine-learning-introduction']],
    },
    {
      id: 'ai-2', title: 'Classification & evaluation', hours: 8,
      outcome: 'Choose the right metric for a business problem and explain why.',
      topics: ['Logistic regression and decision boundaries', 'Overfitting and regularization', 'Precision, recall, F1, ROC-AUC, PR-AUC', 'Train / validation / test splits and cross-validation'],
      practice: 'Course 1 week 3 + Course 2 evaluation. Train a classifier in scikit-learn on a real dataset and report 3 metrics.',
      links: [['scikit-learn: model evaluation', 'https://scikit-learn.org/stable/modules/model_evaluation.html'], ['Google ML crash course', 'https://developers.google.com/machine-learning/crash-course']],
    },
    {
      id: 'ai-3', title: 'Trees, ensembles & unsupervised', hours: 8,
      outcome: 'Explain why gradient boosting wins on tabular data.',
      topics: ['Decision trees, random forests, gradient boosting (XGBoost / LightGBM)', 'Bias-variance trade-off', 'Feature engineering and data leakage', 'k-means and PCA'],
      practice: 'Finish Course 2 and the trees part of Course 3. Enter a Kaggle playground competition with a boosted model.',
      links: [['Kaggle Learn: intermediate ML', 'https://www.kaggle.com/learn/intermediate-machine-learning'], ['StatQuest: gradient boost', 'https://www.youtube.com/@statquest']],
    },
    {
      id: 'ai-4', title: 'Neural networks & backprop', hours: 8,
      outcome: 'Build backprop from scratch and explain every line.',
      topics: ['Neurons, activations, loss functions', 'Computational graphs and the chain rule', 'Backpropagation by hand', 'Optimizers: SGD, momentum, Adam'],
      practice: 'Karpathy “Building micrograd”. Re-implement it without looking.',
      links: [['Neural Networks: Zero to Hero', 'https://karpathy.ai/zero-to-hero.html'], ['3Blue1Brown: neural networks', 'https://www.3blue1brown.com/topics/neural-networks']],
    },
    {
      id: 'ai-5', title: 'Embeddings & language models', hours: 8,
      outcome: 'Train a small character-level language model.',
      topics: ['Bigram models and sampling', 'Embeddings and representation learning', 'MLP language models, batch norm', 'Tokenization (BPE)'],
      practice: 'Karpathy makemore parts 1–3 and the tokenizer video.',
      links: [['Karpathy: makemore', 'https://karpathy.ai/zero-to-hero.html']],
    },
    {
      id: 'ai-6', title: 'Attention & transformers', hours: 10,
      outcome: 'Teach the transformer architecture on a whiteboard.',
      topics: ['Self-attention, queries / keys / values', 'Multi-head attention and positional encoding', 'Decoder-only transformers (GPT)', 'Pre-training vs fine-tuning vs RLHF at a high level'],
      practice: 'Read The Illustrated Transformer, then Karpathy “Let’s build GPT”.',
      links: [['The Illustrated Transformer', 'https://jalammar.github.io/illustrated-transformer/'], ['Karpathy: Let’s build GPT', 'https://karpathy.ai/zero-to-hero.html']],
    },
    {
      id: 'ai-7', title: 'LLM apps: prompting & RAG', hours: 10, milestones: ['pick', 'baseline', 'ingest', 'embed', 'retrieve'],
      outcome: 'Ship a working RAG prototype that cites its sources.',
      topics: ['Prompt engineering and structured outputs', 'Chunking strategies', 'Embedding models and vector indexes (HNSW)', 'Hybrid search and reranking'],
      practice: 'AI Engineering ch. 5–6. Build the RAG project milestones through retrieval with citations.',
      links: [['AI Engineering (Chip Huyen)', 'https://www.oreilly.com/library/view/ai-engineering/9781098166298/'], ['Claude docs: prompt engineering', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview']],
    },
    {
      id: 'ai-8', title: 'Evals & fine-tuning', hours: 10, milestones: ['evalset', 'evals', 'improve'],
      outcome: 'Measure quality with numbers and decide fine-tune vs RAG vs prompt.',
      topics: ['Golden sets and offline evals', 'LLM-as-judge and its pitfalls', 'Retrieval metrics: recall@k, MRR', 'Fine-tuning vs RAG vs prompting; LoRA'],
      practice: 'Build a 30–50 question golden set, measure, then try one improvement and re-measure.',
      links: [['Hamel Husain: your AI product needs evals', 'https://hamel.dev/blog/posts/evals/'], ['Hugging Face: PEFT / LoRA', 'https://huggingface.co/docs/peft/index']],
    },
    {
      id: 'ai-9', title: 'Agents, serving & safety', hours: 8, milestones: ['ui'],
      outcome: 'Explain tool use, latency/cost trade-offs and prompt-injection defenses.',
      topics: ['Tool use and agent loops; MCP', 'Context engineering: what the model sees, tools, memory', 'Small and open-weight models vs frontier models; inference cost', 'Latency, cost, caching and batching', 'Guardrails, hallucinations and prompt injection', 'Deploying a model-backed app'],
      practice: 'Add a simple UI to the project and deploy it (use the DevOps module’s pipeline if you have it).',
      links: [['Anthropic: building effective agents', 'https://www.anthropic.com/engineering/building-effective-agents'], ['Anthropic: effective context engineering', 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents'], ['OWASP Top 10 for LLM apps', 'https://genai.owasp.org/llm-top-10/']],
    },
    {
      id: 'ai-10', title: 'ML system design & project story', hours: 8, milestones: ['writeup', 'pitch'],
      outcome: 'Answer an ML system design round and pitch your project in 2 and 10 minutes.',
      topics: ['Data pipelines and feature stores', 'Training vs serving, online vs batch inference', 'Monitoring and data drift', 'A/B testing models'],
      practice: 'Designing ML Systems key chapters. Write the project write-up and rehearse the pitch.',
      links: [['Designing Machine Learning Systems', 'https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/'], ['ML system design case studies (Evidently)', 'https://www.evidentlyai.com/ml-system-design']],
    },
  ],

  // ------------------------------------------------------------------ DevOps & delivery
  ops: [
    {
      id: 'ops-1', title: 'Git workflows & delivery basics', hours: 5, milestones: ['repo'],
      outcome: 'Explain trunk-based development, code review flow and the DORA metrics.',
      topics: [
        ['git-flow', 'Trunk-based development vs GitFlow; short-lived branches'],
        ['git-rebase', 'Rebase vs merge, squash, cherry-pick, bisect'],
        ['pr-review', 'Pull requests, code owners, branch protection'],
        ['dora', 'DORA metrics: lead time, deploy frequency, change failure rate, MTTR'],
        ['semver', 'Semantic versioning, tags and changelogs'],
      ],
      practice: 'Put this tracker in a GitHub repo with branch protection on main and a PR template.',
      links: [['Pro Git (free book)', 'https://git-scm.com/book/en/v2'], ['Trunk-based development', 'https://trunkbaseddevelopment.com/'], ['DORA research', 'https://dora.dev/']],
    },
    {
      id: 'ops-2', title: 'Continuous integration', hours: 6, milestones: ['ci'],
      outcome: 'Build a fast CI pipeline with caching, tests and required checks.',
      topics: [
        ['ci-stages', 'Pipeline stages: lint → test → build → package'],
        ['gha', 'GitHub Actions: workflows, jobs, matrices, reusable workflows'],
        ['ci-cache', 'Dependency caching and build artifacts'],
        ['test-pyramid', 'Test pyramid; flaky tests and how to quarantine them'],
        ['ci-alt', 'How GitLab CI / Jenkins / CircleCI map to the same ideas'],
      ],
      practice: 'Add a CI workflow that runs install, lint and build on every pull request, and make it a required check.',
      links: [['GitHub Actions docs', 'https://docs.github.com/en/actions'], ['Martin Fowler: continuous integration', 'https://martinfowler.com/articles/continuousIntegration.html']],
    },
    {
      id: 'ops-3', title: 'Containers & Docker', hours: 6, milestones: ['docker'],
      outcome: 'Write a small, secure, multi-stage Dockerfile and explain layers.',
      topics: [
        ['docker-basics', 'Images, containers, layers and the build cache'],
        ['docker-multistage', 'Multi-stage builds and small base images (alpine, distroless)'],
        ['docker-compose', 'Docker Compose for local dev with a database'],
        ['docker-sec', 'Non-root users, image scanning, pinning digests'],
        ['registries', 'Registries (GHCR, ECR) and image tagging strategy'],
      ],
      practice: 'Containerize the tracker with a multi-stage Dockerfile (build with Node, serve with nginx) and push it to GHCR from CI.',
      links: [['Docker: get started', 'https://docs.docker.com/get-started/'], ['Dockerfile best practices', 'https://docs.docker.com/build/building/best-practices/']],
    },
    {
      id: 'ops-4', title: 'Continuous delivery & deployment strategies', hours: 6, milestones: ['deploy'],
      outcome: 'Choose between rolling, blue-green and canary, and roll back safely.',
      topics: [
        ['cd-vs-cd', 'Continuous delivery vs continuous deployment; environments and promotion'],
        ['strategies', 'Rolling, blue-green, canary and shadow deployments'],
        ['flags', 'Feature flags and dark launches'],
        ['rollback', 'Rollback vs roll forward; immutable artifacts'],
        ['preview', 'Preview environments per pull request'],
      ],
      practice: 'Deploy the tracker automatically on merge to main, with a preview deployment for each PR.',
      links: [['Continuous Delivery (Humble & Farley)', 'https://continuousdelivery.com/'], ['Martin Fowler: blue-green deployment', 'https://martinfowler.com/bliki/BlueGreenDeployment.html']],
    },
    {
      id: 'ops-5', title: 'Kubernetes essentials', hours: 8, milestones: ['k8s'],
      outcome: 'Deploy, expose, scale and debug an app on Kubernetes.',
      topics: [
        ['k8s-objects', 'Pods, Deployments, ReplicaSets, Services'],
        ['k8s-gateway', 'Gateway API for traffic in (Ingress NGINX stopped getting fixes in 2026)'],
        ['k8s-config', 'ConfigMaps, Secrets, resource requests and limits'],
        ['k8s-probes', 'Liveness / readiness probes and rolling updates'],
        ['k8s-scale', 'Horizontal Pod Autoscaler and cluster autoscaling'],
        ['helm', 'Helm charts and Kustomize'],
        ['k8s-debug', 'Debugging: kubectl describe, logs, exec, events'],
      ],
      practice: 'Run a local cluster (kind or minikube) and deploy the tracker image with a Deployment, Service and a Gateway API route.',
      links: [['Kubernetes basics tutorial', 'https://kubernetes.io/docs/tutorials/kubernetes-basics/'], ['Gateway API', 'https://gateway-api.sigs.k8s.io/'], ['kind', 'https://kind.sigs.k8s.io/']],
    },
    {
      id: 'ops-6', title: 'Infrastructure as code & GitOps', hours: 6, milestones: ['iac'],
      outcome: 'Provision infrastructure with Terraform and deploy via GitOps.',
      topics: [
        ['tf-basics', 'Terraform / OpenTofu: providers, resources, plan / apply'],
        ['tf-state', 'Remote state, locking and drift'],
        ['tf-modules', 'Modules and per-environment config'],
        ['gitops', 'GitOps with Argo CD or Flux: desired state in git'],
        ['cloud-basics', 'Cloud building blocks: VPC, IAM, compute, managed DB'],
      ],
      practice: 'Write Terraform for a small cloud setup (bucket + CDN or a managed Postgres), run plan in CI on PRs.',
      links: [['HashiCorp Terraform tutorials', 'https://developer.hashicorp.com/terraform/tutorials'], ['OpenTofu docs', 'https://opentofu.org/docs/'], ['Argo CD docs', 'https://argo-cd.readthedocs.io/en/stable/']],
    },
    {
      id: 'ops-7', title: 'Database DevOps: migrations', hours: 7, milestones: ['migrations'],
      outcome: 'Ship schema changes with zero downtime through the pipeline.',
      topics: [
        ['migration-tools', 'Versioned migrations: Flyway, Liquibase, Alembic, Prisma Migrate'],
        ['expand-contract', 'Expand / contract (parallel change) for zero-downtime schema changes'],
        ['backfills', 'Safe backfills, batching and lock-aware DDL (e.g. CREATE INDEX CONCURRENTLY)'],
        ['migrations-ci', 'Running and testing migrations in CI against a real database'],
        ['db-rollback', 'Rolling back schema vs rolling forward; data migrations vs schema migrations'],
      ],
      practice: 'Build a tiny API with Postgres. Add versioned migrations, run them in CI in a Postgres service container, and do one expand/contract rename.',
      links: [['Evolutionary database design (Fowler)', 'https://martinfowler.com/articles/evodb.html'], ['Flyway docs', 'https://documentation.red-gate.com/flyway'], ['Strong Migrations (unsafe migration patterns)', 'https://github.com/ankane/strong_migrations']],
    },
    {
      id: 'ops-8', title: 'Database operations & reliability', hours: 7, milestones: ['backup'],
      outcome: 'Run a production database: backups, failover, pooling and slow-query triage.',
      topics: [
        ['backups', 'Backups, point-in-time recovery and restore drills'],
        ['db-ha', 'Replication, failover and read replicas in practice'],
        ['pooling', 'Connection pooling (PgBouncer) and connection limits'],
        ['slow-queries', 'Finding slow queries: EXPLAIN ANALYZE, pg_stat_statements'],
        ['db-secrets', 'Credentials, rotation and least privilege for databases'],
        ['db-scale', 'Vertical scaling, partitioning and when to shard'],
      ],
      practice: 'Take a backup of your Postgres, delete a table, and restore it. Time it and write the runbook.',
      links: [['Database Reliability Engineering (Campbell & Majors)', 'https://www.oreilly.com/library/view/database-reliability-engineering/9781491925935/'], ['PostgreSQL docs: backup and restore', 'https://www.postgresql.org/docs/current/backup.html']],
    },
    {
      id: 'ops-9', title: 'Observability & SRE', hours: 6, milestones: ['observe'],
      outcome: 'Define SLOs, instrument a service and run an incident.',
      topics: [
        ['three-pillars', 'Metrics, logs and traces; when each helps'],
        ['otel', 'OpenTelemetry instrumentation and collectors'],
        ['prom-grafana', 'Prometheus + Grafana dashboards'],
        ['llm-obs', 'Observing LLM features: traces, token cost, quality signals'],
        ['slo', 'SLIs, SLOs, error budgets and alerting on symptoms'],
        ['incidents', 'Incident response, on-call and blameless postmortems'],
      ],
      practice: 'Add health checks and basic metrics to your API, build one dashboard and one alert, then write a mock postmortem.',
      links: [['Google SRE books (free)', 'https://sre.google/books/'], ['OpenTelemetry docs', 'https://opentelemetry.io/docs/'], ['Observability Engineering (2nd ed.)', 'https://www.oreilly.com/library/view/observability-engineering-2nd/9781098179915/']],
    },
    {
      id: 'ops-10', title: 'Security & supply chain', hours: 5, milestones: ['secure'],
      outcome: 'Keep secrets out of code and secure the build pipeline.',
      topics: [
        ['secrets', 'Secrets management: GitHub secrets, Vault, cloud secret managers'],
        ['oidc', 'OIDC from CI to the cloud instead of long-lived keys'],
        ['scanning', 'Dependency scanning, SAST, Dependabot / Renovate'],
        ['sbom', 'SBOMs, signing images (Sigstore / cosign), SLSA levels'],
        ['least-priv', 'Least-privilege tokens and workflow permissions'],
        ['agent-perms', 'Securing AI agents and coding agents: sandboxing, scoped permissions, reviewing their changes'],
      ],
      practice: 'Turn on Dependabot and CodeQL for the repo, restrict workflow permissions, and remove any long-lived secrets.',
      links: [['GitHub: secure use of Actions', 'https://docs.github.com/en/actions/reference/security/secure-use'], ['SLSA framework', 'https://slsa.dev/']],
    },
  ],

  // ------------------------------------------------------------------ Product thinking
  product: [
    {
      id: 'product-1', title: 'Users, problems & jobs to be done', hours: 4,
      outcome: 'Describe any feature as a user problem with a measurable outcome, not as a solution.',
      topics: [
        ['pm-problem', 'Problem space vs solution space'],
        ['pm-jtbd', 'Jobs to be done: what is the user “hiring” the product for?'],
        ['pm-users', 'Users vs customers vs buyers; segments and personas'],
        ['pm-engineer', 'What a product-minded engineer does differently'],
        ['pm-value', 'Value, usability, feasibility and viability risks'],
      ],
      practice: 'Pick a feature you built at work. Rewrite it as: who has the problem, how they solve it today, and how you would know it worked.',
      links: [['The product-minded software engineer (Gergely Orosz)', 'https://blog.pragmaticengineer.com/the-product-minded-engineer/'], ['Inspired (Marty Cagan)', 'https://www.svpg.com/books/inspired-how-to-create-tech-products-customers-love-2nd-edition/']],
    },
    {
      id: 'product-2', title: 'Discovery & talking to users', hours: 4,
      outcome: 'Run a user interview that produces facts, not compliments.',
      topics: [
        ['pm-mom-test', 'The Mom Test: ask about their life, not your idea'],
        ['pm-interviews', 'Continuous customer interviews and synthesis'],
        ['pm-ost', 'Opportunity solution trees'],
        ['pm-assumptions', 'Identifying and testing the riskiest assumption'],
        ['pm-prototype', 'Prototypes, fake doors and concierge tests'],
      ],
      practice: 'Interview 3 people about how they prepare for interviews. Write down 3 facts and 1 assumption you were wrong about.',
      links: [['The Mom Test (Rob Fitzpatrick)', 'https://www.momtestbook.com/'], ['Continuous Discovery Habits (Teresa Torres)', 'https://www.producttalk.org/continuous-discovery-habits/']],
    },
    {
      id: 'product-3', title: 'Metrics that matter', hours: 4,
      outcome: 'Define a north star metric, its input metrics and guardrails for any product.',
      topics: [
        ['pm-north-star', 'North star metric and input metrics'],
        ['pm-funnels', 'Funnels, activation and conversion'],
        ['pm-retention', 'Retention curves and cohorts'],
        ['pm-guardrails', 'Guardrail metrics and vanity metrics'],
        ['pm-instrument', 'Instrumenting events: what engineers should log'],
      ],
      practice: 'For a product you use daily (Spotify, Uber…), define the north star, 3 input metrics and 2 guardrails.',
      links: [['North Star Playbook (Amplitude)', 'https://amplitude.com/books/north-star'], ['Lean Analytics (Croll & Yoskovitz)', 'https://leananalyticsbook.com/']],
    },
    {
      id: 'product-4', title: 'Experiments & data-informed decisions', hours: 4,
      outcome: 'Design an A/B test and say when not to run one.',
      topics: [
        ['pm-ab', 'A/B testing: hypothesis, control, variant, success metric'],
        ['pm-stats', 'Sample size, significance and peeking'],
        ['pm-pitfalls', 'Novelty effects, network effects, Simpson’s paradox'],
        ['pm-flags', 'Feature flags and gradual rollouts as experiments'],
        ['pm-qual', 'When qualitative evidence beats an experiment'],
      ],
      practice: 'Write an experiment plan for one feature of your RAG project or this tracker: hypothesis, metric, sample size, decision rule.',
      links: [['Trustworthy Online Controlled Experiments (Kohavi et al.)', 'https://experimentguide.com/'], ['Evan Miller: sample size calculator', 'https://www.evanmiller.org/ab-testing/sample-size.html']],
    },
    {
      id: 'product-5', title: 'Prioritization, scoping & trade-offs', hours: 4,
      outcome: 'Cut scope to ship the smallest valuable thing, and defend the trade-off.',
      topics: [
        ['pm-rice', 'RICE and impact vs effort'],
        ['pm-mvp', 'MVPs, appetite and fixed time / variable scope'],
        ['pm-build-trap', 'Outcomes over output: escaping the build trap'],
        ['pm-tech-debt', 'Technical debt as a product decision'],
        ['pm-say-no', 'Saying no and negotiating scope with stakeholders'],
      ],
      practice: 'Write a one-page “shaped” pitch for a feature: problem, appetite, solution sketch, rabbit holes, no-gos.',
      links: [['Shape Up (Basecamp, free)', 'https://basecamp.com/shapeup'], ['Escaping the Build Trap (Melissa Perri)', 'https://melissaperri.com/book']],
    },
    {
      id: 'product-6', title: 'Product sense in interviews & docs', hours: 5,
      outcome: 'Open every design round with users and goals, and tell stories in business impact.',
      topics: [
        ['pm-sd', 'Start system design with users, use cases and success metrics'],
        ['pm-sense', 'Product sense questions: “how would you improve X?”'],
        ['pm-docs', 'Writing PRDs, RFCs and design docs'],
        ['pm-impact', 'Describing results in business terms (revenue, retention, cost, time)'],
        ['pm-collab', 'Working with PMs and designers: when to push back'],
      ],
      practice: 'Rewrite the Result of 3 STAR stories in business terms, and answer “how would you improve Google Maps?” out loud in 10 minutes.',
      links: [['Design docs at Google', 'https://www.industrialempathy.com/posts/design-docs-at-google/'], ['Cracking the PM Interview', 'https://www.crackingthepminterview.com/']],
    },
  ],

  // ------------------------------------------------------------------ Fundamentals
  fund: [
    {
      id: 'fund-1', title: 'The web request, end to end', hours: 4,
      outcome: 'Answer “what happens when you type a URL” in 5 confident minutes.',
      topics: ['DNS resolution and caching', 'HTTP request/response, status codes, idempotency', 'Browsers, cookies and sessions'],
      practice: 'Write your own “type a URL” answer in one page, then say it out loud.',
      links: [['What happens when… (GitHub)', 'https://github.com/alex/what-happens-when']],
    },
    {
      id: 'fund-2', title: 'Transport & security', hours: 4,
      outcome: 'Compare TCP, UDP, TLS and HTTP versions precisely.',
      topics: ['TCP vs UDP, 3-way handshake, congestion control', 'TLS handshake and certificates', 'HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC)'],
      practice: 'Read High Performance Browser Networking chapters on TCP and TLS.',
      links: [['High Performance Browser Networking', 'https://hpbn.co/']],
    },
    {
      id: 'fund-3', title: 'Database internals', hours: 5,
      outcome: 'Explain isolation anomalies and index internals with examples.',
      topics: ['ACID transactions', 'Isolation levels: dirty read, non-repeatable read, phantom, write skew', 'B-tree vs LSM indexes', 'Query plans and N+1 problems', 'Normalization vs denormalization'],
      practice: 'Reproduce a non-repeatable read in Postgres with two terminals.',
      links: [['DDIA (2nd ed.): transactions chapter', 'https://dataintensive.net/'], ['Use The Index, Luke', 'https://use-the-index-luke.com/']],
    },
    {
      id: 'fund-4', title: 'Processes, threads & concurrency', hours: 5,
      outcome: 'Debug a race condition and explain locks vs semaphores.',
      topics: ['Processes vs threads, context switching', 'Mutexes, semaphores, condition variables', 'Race conditions and atomic operations', 'Async I/O and the event loop'],
      practice: 'Write a tiny program with a race condition, then fix it two different ways.',
      links: [['OSTEP: concurrency', 'https://pages.cs.wisc.edu/~remzi/OSTEP/']],
    },
    {
      id: 'fund-5', title: 'Memory, scheduling & deadlocks', hours: 4,
      outcome: 'Explain virtual memory and the four deadlock conditions.',
      topics: ['Virtual memory and paging, TLB', 'CPU scheduling algorithms', 'Deadlock conditions and prevention', 'Memory hierarchy and caching'],
      practice: 'OSTEP virtualization chapters. Draw the address translation path.',
      links: [['OSTEP: virtualization', 'https://pages.cs.wisc.edu/~remzi/OSTEP/']],
    },
    {
      id: 'fund-6', title: 'Code design & low-level design', hours: 6,
      outcome: 'Solve an LLD round: classes, interfaces and trade-offs.',
      topics: ['SOLID principles', 'Factory, strategy, observer, decorator', 'LLD classics: parking lot, LRU cache, elevator', 'Testing strategy: unit vs integration', 'Reviewing AI-generated code: small diffs, tests first, understand before you merge'],
      practice: 'Do one LLD problem out loud: parking lot or LRU cache, with code.',
      links: [['A Philosophy of Software Design', 'https://web.stanford.edu/~ouster/cgi-bin/book.php'], ['Refactoring.Guru: design patterns', 'https://refactoring.guru/design-patterns'], ['Thoughtworks Radar Vol. 34: fundamentals vs cognitive debt', 'https://www.thoughtworks.com/en-us/about-us/news/2026/combat-ai-cognitive-debt-radar-v34']],
    },
    {
      id: 'fund-7', title: 'Behavioral stories, part 1', hours: 4,
      outcome: 'Four polished STAR stories with numbers.',
      topics: ['STAR structure and timing (2 minutes)', 'Impact, conflict, failure, disagreement stories', 'Quantifying results'],
      practice: 'Write STAR stories 1–4 on the Fundamentals page and record yourself telling one.',
      links: [['Tech Interview Handbook: behavioral', 'https://www.techinterviewhandbook.org/behavioral-interview/']],
    },
    {
      id: 'fund-8', title: 'Behavioral stories, part 2 & mocks', hours: 5,
      outcome: 'All STAR stories ready and two mock interviews done.',
      topics: ['Deadline, ownership, ambiguity, mentoring stories', 'Questions to ask the interviewer', 'Mock interview feedback loop'],
      practice: 'Write the remaining STAR stories, including the product decision one, and do two mock interviews (peer or interviewing.io).',
      links: [['interviewing.io', 'https://interviewing.io/'], ['Exponent peer mocks', 'https://www.tryexponent.com/practice']],
    },
  ],
}

/** What the final review week looks like for each area. */
const REVIEW = {
  dsa: { title: 'Final review: timed mixed sets', outcome: 'Calm, fast pattern recognition.', topics: ['Mixed timed sets', 'Clear the review queue', 'Re-solve your 10 hardest problems'], practice: 'Two timed sets of 3 problems and an empty review queue.', links: [] },
  sd: { title: 'Final review: mock designs', outcome: 'Two designs you can deliver in your sleep.', topics: ['Skim your one-page summaries', 'Redo your two weakest designs', 'One mock design interview'], practice: 'One mock design round, then rest.', links: [] },
  ai: { title: 'Final review: project & concepts', outcome: 'Project story and core concepts sharp.', topics: ['Re-read project notes and numbers', 'Rehearse the 2- and 10-minute pitch', 'Skim transformer and RAG notes'], practice: 'Pitch the project to a friend.', links: [] },
  ops: { title: 'Final review: pipeline walkthrough', outcome: 'Walk an interviewer through your delivery pipeline.', topics: ['Draw your pipeline from commit to production', 'Explain one migration you shipped with zero downtime', 'Explain your rollback plan'], practice: 'Whiteboard the pipeline in 5 minutes.', links: [] },
  product: { title: 'Final review: product stories', outcome: 'Every answer anchored in users and impact.', topics: ['Re-read your metric and experiment notes', 'Practise one product sense question', 'Check every STAR result has a number'], practice: 'One product sense answer out loud, 10 minutes.', links: [] },
  fund: { title: 'Final review: rest & confidence', outcome: 'Rested and confident.', topics: ['Skim fundamentals notes', 'Read your STAR stories once', 'Sleep'], practice: 'You did the work.', links: [] },
}

// One subject per module: combined modules are split (see splits.js).
export const CURRICULUM = Object.fromEntries(Object.entries({ ...CORE_CURRICULUM, ...EXTRA_CURRICULUM }).map(([t, mods]) => [t, applySplits(mods)]))
Object.assign(REVIEW, EXTRA_REVIEW)

// Every topic gets an id so it can be checked off on its own. Topics written as plain text get
// `<module id>.<n>`; topics that already had ids keep them (so existing progress stays).
for (const mods of Object.values(CURRICULUM)) {
  for (const m of mods) m.topics = (m.topics || []).map((t, i) => (Array.isArray(t) ? t : [`${m.id}.${i + 1}`, t]))
}

/** Where an area's checked topics are stored in your progress. */
export const TOPIC_STORE = { ops: 'opsTopics', product: 'productTopics' }
export const topicStoreFor = (track) => TOPIC_STORE[track] || 'areaTopics'

/** { done, total } topics checked in a module. */
export function moduleTopics(state, track, m) {
  const store = state[topicStoreFor(track)] || {}
  return { done: m.topics.filter(([id]) => store[id]).length, total: m.topics.length }
}
/** A module is done when you marked it done, or when every one of its topics is checked. */
export function isModuleDone(state, track, m) {
  if (state.moduleDone?.[m.id]) return true
  const { done, total } = moduleTopics(state, track, m)
  return total > 0 && done === total
}
/** { module id: true } for every finished module, for the plan position. */
export function doneModules(state) {
  const out = {}
  for (const [track, mods] of Object.entries(CURRICULUM)) for (const m of mods) if (isModuleDone(state, track, m)) out[m.id] = true
  return out
}

/** Old combined DSA modules -> the per-pattern modules that replaced them (for existing progress). */
export const SPLIT_MODULES = {
  'dsa-1': ['dsa-arrays-hashing', 'dsa-two-pointers'],
  'dsa-2': ['dsa-sliding-window', 'dsa-stack'],
  'dsa-3': ['dsa-binary-search', 'dsa-linked-list'],
  'dsa-4': ['dsa-prefix-sum'],
  'dsa-5': ['dsa-trees'],
  'dsa-6': ['dsa-tries'],
  'dsa-7': ['dsa-heap'],
  'dsa-8': ['dsa-backtracking'],
  'dsa-9': ['dsa-graphs', 'dsa-union-find'],
  'dsa-10': ['dsa-dp-1d'],
  'dsa-11': ['dsa-dp-2d', 'dsa-greedy'],
  'dsa-12': ['dsa-intervals', 'dsa-math-bits', 'dsa-weighted-graphs'],
  'dsa-13': ['dsa-stretch'],
  ...SPLIT_IDS,
}

// ---------------------------------------------------------------------------
// Plan building
// ---------------------------------------------------------------------------
export const PLAN_PRESETS = [30, 45, 60, 90, 120, 180]
export const MIN_DAYS = 14
export const MAX_DAYS = 365
export const clampDays = (n) => Math.max(MIN_DAYS, Math.min(MAX_DAYS, Math.round(Number(n) || 90)))

const PHASE_NAMES = {
  1: ['Sprint'],
  2: ['Foundations', 'Interview mode'],
  3: ['Foundations', 'Depth', 'Interview mode'],
}

const cache = new Map()

/**
 * Spread every selected area's modules across the plan.
 * Returns { days, weeks, totalWeeks, phases, firstWeek: {moduleId|patternId|designId|milestoneId: week} }
 */
/** Modules only included when you opt in (Plan setup → stretch DSA). */
export const STRETCH_MODULES = ['dsa-stretch']
export const modulesFor = (track, stretch) => CURRICULUM[track].filter((m) => stretch || !STRETCH_MODULES.includes(m.id))

/**
 * Split a path into `k` lanes that run side by side. Areas keep their order; each one goes to the
 * lane with the least work so far, so the lanes finish at about the same time.
 */
export function lanesFor(tracks, k, stretch = false) {
  const n = Math.max(1, Math.min(k || 1, tracks.length || 1))
  const lanes = Array.from({ length: n }, () => ({ tracks: [], hours: 0 }))
  for (const t of tracks) {
    const lane = lanes.reduce((a, b) => (b.hours < a.hours ? b : a))
    lane.tracks.push(t)
    lane.hours += areaHours(t, stretch)
  }
  return lanes
}

/**
 * sequence = false: every area runs in parallel, each spread over the whole plan.
 * sequence = true: one area at a time, in the order given, each getting a block of weeks
 * in proportion to its content.
 */
export function buildPlan(planDays = 90, tracks = DEFAULT_TRACKS, stretch = false, sequence = false, focus = 1) {
  const days = clampDays(planDays)
  const selected = sequence ? tracks.filter((t, i) => AREA_IDS.includes(t) && tracks.indexOf(t) === i) : AREA_IDS.filter((id) => tracks.includes(id))
  const key = `${days}|${selected.join(',')}|${stretch}|${sequence}|${focus}`
  if (cache.has(key)) return cache.get(key)

  const totalWeeks = Math.ceil(days / 7)
  const hasReview = totalWeeks >= 6
  const contentWeeks = totalWeeks - (hasReview ? 1 : 0)
  const weeks = Array.from({ length: totalWeeks }, (_, i) => ({ n: i + 1, review: hasReview && i === totalWeeks - 1, items: {} }))
  const firstWeek = {}

  // Which weeks each area occupies: all of them (parallel), or a block sized by content within its lane
  // (one lane = one area at a time; 2–3 lanes = that many areas at the same time).
  const ranges = {}
  if (!sequence) for (const t of selected) ranges[t] = [0, contentWeeks]
  else {
    for (const lane of lanesFor(selected, focus, stretch)) {
      const laneHours = lane.hours || 1
      let cum = 0
      for (const t of lane.tracks) {
        const from = Math.floor((contentWeeks * cum) / laneHours)
        cum += areaHours(t, stretch)
        ranges[t] = [from, Math.min(contentWeeks, Math.max(from + 1, Math.floor((contentWeeks * cum) / laneHours)))]
      }
    }
  }

  for (const track of selected) {
    const mods = modulesFor(track, stretch)
    const M = mods.length
    const [from, to] = ranges[track]
    const W = to - from
    // How many weeks each module spans (>= 1 when there are more weeks than modules).
    for (let local = 1; local <= W; local++) {
      const w = from + local
      const start = Math.floor(((local - 1) * M) / W)
      const end = Math.max(start + 1, Math.floor((local * M) / W))
      const items = []
      for (let i = start; i < Math.min(end, M); i++) {
        const m = mods[i]
        // part numbering when a module spans several weeks
        const spanStart = firstWeekOf(i, M, W)
        const spanEnd = lastWeekOf(i, M, W)
        items.push({ module: m, part: local - spanStart + 1, parts: spanEnd - spanStart + 1 })
        if (!firstWeek[m.id]) {
          firstWeek[m.id] = w
          for (const ref of [...(m.patterns || []), ...(m.designs || []), ...(m.milestones || [])]) firstWeek[ref] = w
        }
      }
      if (items.length) weeks[w - 1].items[track] = items
    }
    if (hasReview) weeks[totalWeeks - 1].items[track] = [{ module: { id: `${track}-review`, ...REVIEW[track] }, part: 1, parts: 1 }]
  }

  const P = Math.min(3, totalWeeks)
  const phaseOf = (w) => Math.min(P, Math.ceil((w * P) / totalWeeks))
  const phases = PHASE_NAMES[P].map((name, i) => {
    const ws = weeks.filter((w) => phaseOf(w.n) === i + 1)
    const fromDay = (ws[0].n - 1) * 7 + 1
    const toDay = Math.min(days, ws[ws.length - 1].n * 7)
    const goals = selected.map((t) => {
      const titles = [...new Set(ws.flatMap((w) => (w.items[t] || []).map((x) => x.module.title)))]
      return { track: t, from: titles[0], to: titles[titles.length - 1], count: titles.length }
    }).filter((g) => g.count)
    return { n: i + 1, name, fromDay, toDay, weeks: ws.map((w) => w.n), goals }
  })

  const plan = { days, totalWeeks, weeks, phases, phaseOf, firstWeek, tracks: selected, sequence, focus, ranges }
  cache.set(key, plan)
  return plan
}

function firstWeekOf(i, M, W) {
  for (let w = 1; w <= W; w++) {
    const start = Math.floor(((w - 1) * M) / W)
    const end = Math.max(start + 1, Math.floor((w * M) / W))
    if (i >= start && i < end) return w
  }
  return W
}
function lastWeekOf(i, M, W) {
  for (let w = W; w >= 1; w--) {
    const start = Math.floor(((w - 1) * M) / W)
    const end = Math.max(start + 1, Math.floor((w * M) / W))
    if (i >= start && i < end) return w
  }
  return 1
}

/** How many areas you work on at the same time (only meaningful when order is 'sequence'). */
export const focusOf = (profile) => Math.max(1, Math.min(3, Number(profile?.focus) || 1))
export const planFor = (profile) => buildPlan(profile?.planDays, profile?.tracks || DEFAULT_TRACKS, !!profile?.dsaStretch, profile?.order === 'sequence', focusOf(profile))

// ---------------------------------------------------------------------------
// Load check: does the content fit the time you have?
// DSA gets about 35% of your weekly hours (the daily problems); the other areas
// share the rest in proportion to how much content each has.
// ---------------------------------------------------------------------------
export const DEFAULT_WEEKLY_HOURS = 22
export const WEEKLY_HOURS_OPTIONS = [8, 12, 16, 22, 30, 40]

export const areaHours = (track, stretch = false) => (CURRICULUM[track] ? modulesFor(track, stretch) : []).reduce((s, m) => s + (m.hours || 0), 0)

export function planLoad(profile) {
  const tracks = AREA_IDS.filter((t) => (profile?.tracks || DEFAULT_TRACKS).includes(t))
  const weekly = profile?.weeklyHours || DEFAULT_WEEKLY_HOURS
  const oneAtATime = profile?.order === 'sequence'
  const focus = focusOf(profile)
  const days = clampDays(profile?.planDays)
  const hasDsa = tracks.includes('dsa')
  const others = tracks.filter((t) => t !== 'dsa')
  const dsaShare = hasDsa ? (others.length ? 0.35 : 1) : 0
  const stretch = !!profile?.dsaStretch
  const dsaHours = hasDsa ? areaHours('dsa', stretch) : 0
  const otherHours = others.reduce((s, t) => s + areaHours(t), 0)
  // One area at a time: all study time goes to the current area, so the total is what matters.
  // With k areas at a time, each lane gets 1/k of your hours; the busiest lane sets the length.
  const weeksNeeded = oneAtATime
    ? Math.max(...lanesFor((profile?.tracks || DEFAULT_TRACKS).filter((t) => tracks.includes(t)), focus, stretch).map((l) => l.hours)) / (weekly / Math.min(focus, tracks.length || 1))
    : Math.max(
    dsaShare ? dsaHours / (weekly * dsaShare) : 0,
    others.length ? otherHours / (weekly * (1 - dsaShare)) : 0,
  )
  const neededDays = Math.ceil(weeksNeeded * 7)
  const recommendedDays = clampDays(Math.ceil(neededDays / 7) * 7 + (neededDays >= 35 ? 7 : 0)) // + a review week
  const contentHours = dsaHours + otherHours
  const availableHours = Math.round((days / 7) * weekly)
  const ratio = neededDays / days
  const status = ratio <= 1.05 ? 'fits' : ratio <= 1.3 ? 'tight' : 'overloaded'
  const perArea = tracks.map((t) => {
    const h = areaHours(t, stretch)
    const share = oneAtATime ? 1 / Math.min(focus, tracks.length || 1) : t === 'dsa' ? dsaShare : (1 - dsaShare) * (h / (otherHours || 1))
    return { track: t, hours: h, weeklyHours: +(weekly * share).toFixed(1), weeks: +(h / (weekly * (share || 1))).toFixed(1) }
  })
  const finishDate = (start) => { const d = new Date(start || Date.now()); d.setDate(d.getDate() + neededDays); return d }
  return { tracks, weekly, days, contentHours, availableHours, neededDays, recommendedDays, ratio, status, perArea, oneAtATime, focus, finishDate }
}

// ---------------------------------------------------------------------------
// Where you are now, for both pacing modes.
//   pace 'calendar': the plan's dates decide the current week.
//   pace 'self':     no deadline; you move to the next module when you mark the current one done.
// Returns the same helpers either way so pages do not care which mode is on:
//   tracks   all areas in your plan (in path order when one at a time)
//   active   areas you are working on right now
//   current  { area: [{ module, part, parts }] } for right now
//   weekOf   (module / pattern / design / milestone id) -> comparable to `week` (smaller = earlier)
//   status   (module id) -> 'done' | 'now' | 'later'
// ---------------------------------------------------------------------------
export function positionFor(profile, moduleDone = {}, day = 1) {
  const sequence = profile?.order === 'sequence'
  const stretch = !!profile?.dsaStretch
  const raw = (profile?.tracks || DEFAULT_TRACKS).filter((t) => AREA_IDS.includes(t))
  const tracks = sequence ? raw : AREA_IDS.filter((t) => raw.includes(t))

  if (profile?.pace === 'self') {
    const cur = {}
    const refsOf = (m) => [m.id, ...(m.patterns || []), ...(m.designs || []), ...(m.milestones || [])]
    const where = {}
    let total = 0
    let done = 0
    for (const t of tracks) {
      const mods = modulesFor(t, stretch)
      total += mods.length
      const idx = mods.findIndex((m) => !moduleDone[m.id])
      done += mods.filter((m) => moduleDone[m.id]).length
      cur[t] = idx
      mods.forEach((m, i) => refsOf(m).forEach((r) => { where[r] = { t, i } }))
    }
    const remaining = tracks.filter((t) => cur[t] >= 0)
    const active = sequence ? remaining.slice(0, focusOf(profile)) : remaining
    const current = Object.fromEntries(tracks.map((t) => [t, active.includes(t) ? [{ module: modulesFor(t, stretch)[cur[t]], part: 1, parts: 1 }] : []]))
    const status = (id) => {
      const w = where[id]
      if (!w) return 'later'
      if (cur[w.t] < 0 || w.i < cur[w.t]) return 'done'
      return w.i === cur[w.t] && active.includes(w.t) ? 'now' : 'later'
    }
    const weekOf = (id) => ({ done: 0, now: 1, later: 999 }[status(id)])
    return { pace: 'self', sequence, focus: focusOf(profile), tracks, active, current, week: 1, weekOf, status, done, total, finished: !remaining.length, day }
  }

  const plan = buildPlan(profile?.planDays, raw, stretch, sequence, focusOf(profile))
  const week = Math.min(plan.totalWeeks, Math.max(1, Math.ceil(day / 7)))
  const items = plan.weeks[week - 1]?.items || {}
  const active = plan.tracks.filter((t) => (items[t] || []).length)
  const current = Object.fromEntries(plan.tracks.map((t) => [t, items[t] || []]))
  const weekOf = (id) => plan.firstWeek[id] || 999
  const status = (id) => {
    if ((items[Object.keys(items).find((t) => items[t].some((x) => x.module.id === id))] || []).length) return 'now'
    return weekOf(id) < week ? 'done' : 'later'
  }
  let total = 0
  let done = 0
  for (const t of plan.tracks) for (const m of modulesFor(t, stretch)) { total++; if (moduleDone[m.id]) done++ }
  return { pace: 'calendar', sequence, focus: focusOf(profile), tracks: plan.tracks, active, current, week, weekOf, status, done, total, finished: day > plan.days, day, plan }
}

/** Short label for when a module / pattern / design / milestone happens, in either pacing mode. */
export const labelFor = (pos, id) => {
  if (pos.pace === 'self') return { done: 'done', now: 'now', later: 'later' }[pos.status(id)]
  const w = pos.weekOf(id)
  return w < 999 ? `week ${w}` : null
}
/** Weeks label for a module in calendar mode ("Week 3" / "Weeks 3–4"), or its status in own-pace mode. */
export const whenLabel = (pos, track, moduleId) => {
  if (pos.pace === 'self') return { done: 'Done', now: 'Current', later: 'Up next' }[pos.status(moduleId)]
  const ws = pos.plan.weeks.filter((w) => (w.items[track] || []).some((x) => x.module.id === moduleId)).map((w) => w.n)
  if (!ws.length) return 'Not scheduled'
  return ws.length === 1 ? `Week ${ws[0]}` : `Weeks ${ws[0]}–${ws[ws.length - 1]}`
}
