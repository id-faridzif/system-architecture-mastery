import { useState, useEffect, useRef } from "react";

// ─── DATA — System Design & Architecture Mastery (12-Month Syllabus) ──────────
// Schema per month: { id, label, theme, color, certifications:[{label,issuer,url}], weeks:[...] }
// Schema per topic: { name, method, questions:[], testMethod, testLinks:[], practiceLinks:[], sources:[] }
const months = [
  {
    id:0, label:"Month 1", theme:"Fundamentals of Software Architecture", color:"#0369A1",
    certifications:[
      { label:"iSAQB CPSA — Foundation Level", issuer:"iSAQB", url:"https://www.isaqb.org/certifications/cpsa-certifications/cpsa-foundation-level/" },
      { label:"Software Design & Architecture Specialization", issuer:"Coursera / U. Alberta", url:"https://www.coursera.org/specializations/software-design-architecture" }
    ],
    weeks:[
      { week:1, title:"Architectural Thinking & Quality Attributes", topics:[
        { name:"Quality attributes & architecturally significant requirements", method:"Quality Attribute Workshop",
          practiceLinks:[ { label:"SEI Quality Attribute Scenarios", url:"https://insights.sei.cmu.edu/library/" } ],
          questions:[
            "Define the difference between functional requirements and quality attributes (NFRs). Why do quality attributes shape architecture more than features do?",
            "Write 3 quality attribute scenarios (stimulus, environment, response, measure) for an online ticketing platform covering availability, performance, and modifiability.",
            "Two stakeholders demand maximum security AND minimum latency. How do you surface and negotiate the tradeoff architecturally?",
            "What makes a requirement 'architecturally significant'? Give 4 signals you use to flag one."
          ],
          testMethod:"Run a mini Quality Attribute Workshop on a given system: elicit attributes, write 5 measurable scenarios, and rank them. Assessed on measurability and tradeoff awareness.",
          testLinks:[ { label:"SEI — Architecture resources", url:"https://www.sei.cmu.edu/our-work/software-architecture/" } ],
          sources:[
            { label:"Software Architecture in Practice (Bass, Clements, Kazman)", url:"https://www.oreilly.com/library/view/software-architecture-in/9780136885979/" },
            { label:"SEI — Software Architecture", url:"https://www.sei.cmu.edu/our-work/software-architecture/" },
            { label:"ISO/IEC 25010 Quality Model", url:"https://iso25000.com/index.php/en/iso-25000-standards/iso-25010" }
          ]
        }
      ]},
      { week:2, title:"Architecture Styles & Patterns", topics:[
        { name:"Layered, hexagonal, event-driven, microkernel, microservices", method:"Style Selection Exercise",
          practiceLinks:[ { label:"Fundamentals of Software Architecture (O'Reilly)", url:"https://www.oreilly.com/library/view/fundamentals-of-software/9781492043447/" } ],
          questions:[
            "Compare layered (n-tier), hexagonal (ports & adapters), and event-driven architecture. What forces favor each?",
            "What is the dependency rule in hexagonal/clean architecture, and how does it keep the domain independent of frameworks?",
            "For a plugin-extensible product (e.g., an IDE), why is microkernel a strong fit? Sketch the core + plugin contract.",
            "Pick an architecture style for a high-throughput analytics ingestion system and defend it against 2 alternatives."
          ],
          testMethod:"Given 4 system briefs, select and justify an architecture style for each with a one-paragraph tradeoff analysis. Peer review on fit and reasoning.",
          testLinks:[ { label:"Architecture Katas — Neal Ford", url:"https://nealford.com/katas/" } ],
          sources:[
            { label:"Fundamentals of Software Architecture — Richards & Ford", url:"https://www.oreilly.com/library/view/fundamentals-of-software/9781492043447/" },
            { label:"Patterns of Enterprise Application Architecture — Fowler", url:"https://martinfowler.com/books/eaa.html" },
            { label:"The Clean Architecture — Uncle Bob", url:"https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html" }
          ]
        }
      ]},
      { week:3, title:"Documenting Architecture", topics:[
        { name:"C4 model, 4+1 views, and ADRs", method:"Architecture Documentation Exercise",
          practiceLinks:[ { label:"C4 Model — c4model.com", url:"https://c4model.com" }, { label:"Structurizr / PlantUML", url:"https://structurizr.com" } ],
          questions:[
            "Draw the C4 Level 1 (System Context) and Level 2 (Container) diagrams for a food-delivery app. What belongs at each level?",
            "Explain the 4+1 view model (logical, process, development, physical, +scenarios). Which view answers 'how does it scale'?",
            "Why are ADRs (Architecture Decision Records) superior to a wiki paragraph? What sections must an ADR contain?",
            "Critique a diagram that mixes deployment nodes and code classes. How would you split it across C4 levels?"
          ],
          testMethod:"Produce C4 context + container diagrams and 1 ADR for a provided system. Assessed on clarity, correct abstraction level, and decision traceability.",
          testLinks:[ { label:"ADR templates — GitHub", url:"https://github.com/joelparkerhenderson/architecture-decision-record" } ],
          sources:[
            { label:"C4 Model — Simon Brown", url:"https://c4model.com" },
            { label:"Documenting Software Architectures (SEI)", url:"https://www.oreilly.com/library/view/documenting-software-architectures/9780132488617/" },
            { label:"ADR — Michael Nygard", url:"https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions" }
          ]
        }
      ]},
      { week:4, title:"Architecture Tradeoff Analysis", topics:[
        { name:"ATAM, risk analysis & fitness functions", method:"Tradeoff Analysis Method",
          practiceLinks:[ { label:"SEI ATAM Overview", url:"https://www.sei.cmu.edu/our-work/software-architecture/" } ],
          questions:[
            "Walk through ATAM phases. What are sensitivity points, tradeoff points, and risks, and how do you discover them?",
            "Define an 'architecture fitness function'. Give 3 examples that could run in CI to protect a quality attribute.",
            "A design optimizes for performance but increases coupling. Document this as a tradeoff point with the affected attributes.",
            "How do evolutionary architecture and fitness functions prevent architectural drift over years?"
          ],
          testMethod:"Run a lightweight ATAM on a reference architecture: identify 3 sensitivity points, 2 tradeoffs, 2 risks, and propose 2 fitness functions. Mentor review.",
          testLinks:[ { label:"Building Evolutionary Architectures", url:"https://www.oreilly.com/library/view/building-evolutionary-architectures/9781492097532/" } ],
          sources:[
            { label:"Evaluating Software Architectures (ATAM) — SEI", url:"https://www.sei.cmu.edu/our-work/software-architecture/" },
            { label:"Building Evolutionary Architectures — Ford, Parsons, Kua", url:"https://www.oreilly.com/library/view/building-evolutionary-architectures/9781492097532/" },
            { label:"Martin Fowler — Software Architecture Guide", url:"https://martinfowler.com/architecture/" }
          ]
        }
      ]}
    ]
  },
  {
    id:1, label:"Month 2", theme:"Distributed Systems Foundations", color:"#7C3AED",
    certifications:[
      { label:"MIT 6.824 Distributed Systems (free course)", issuer:"MIT OCW", url:"https://pdos.csail.mit.edu/6.824/" },
      { label:"Cloud Computing Concepts (Parts 1 & 2)", issuer:"Coursera / UIUC", url:"https://www.coursera.org/learn/cloud-computing" }
    ],
    weeks:[
      { week:5, title:"CAP, PACELC & Consistency Models", topics:[
        { name:"CAP theorem, PACELC & consistency spectrum", method:"Scenario Classification Quiz",
          practiceLinks:[ { label:"Jepsen — Consistency Models", url:"https://jepsen.io/consistency" } ],
          questions:[
            "State CAP precisely. During a network partition, what does choosing CP vs AP actually mean for clients?",
            "How does PACELC extend CAP with the latency-vs-consistency tradeoff when there is no partition? Give a real datastore example.",
            "Order these from strongest to weakest: linearizability, sequential, causal, eventual consistency. Where does each break user expectations?",
            "Classify DynamoDB, Spanner, and ZooKeeper on the CAP/PACELC spectrum and justify each."
          ],
          testMethod:"Write a 1-page consistency tradeoff analysis for a given system. Score: correctness of classification, justification, and edge-case identification.",
          testLinks:[ { label:"Jepsen analyses", url:"https://jepsen.io/analyses" } ],
          sources:[
            { label:"Designing Data-Intensive Applications — Kleppmann", url:"https://dataintensive.net" },
            { label:"Please stop calling databases CP or AP — Kleppmann", url:"https://martin.kleppmann.com/2015/05/11/please-stop-calling-databases-cp-or-ap.html" },
            { label:"Jepsen — Consistency Models", url:"https://jepsen.io/consistency" }
          ]
        }
      ]},
      { week:6, title:"Time, Clocks & Ordering", topics:[
        { name:"Logical clocks, vector clocks & causality", method:"Ordering Analysis Exercise",
          practiceLinks:[ { label:"Lamport — Time, Clocks paper", url:"https://lamport.azurewebsites.net/pubs/time-clocks.pdf" } ],
          questions:[
            "Why can't you rely on wall-clock time to order events across distributed nodes? What goes wrong?",
            "How do Lamport timestamps establish a happens-before relation? Where do they fall short vs vector clocks?",
            "Explain how vector clocks detect concurrent (conflicting) updates in a Dynamo-style store. How are conflicts resolved?",
            "What problem does Google's TrueTime solve in Spanner, and what hardware does it rely on?"
          ],
          testMethod:"Given an event log across 3 nodes, compute Lamport and vector clock values and identify concurrent events. Assessed on correctness.",
          testLinks:[ { label:"DDIA Ch.8-9 exercises", url:"https://dataintensive.net" } ],
          sources:[
            { label:"Time, Clocks, and the Ordering of Events — Lamport", url:"https://lamport.azurewebsites.net/pubs/time-clocks.pdf" },
            { label:"Designing Data-Intensive Applications — Ch.8/9", url:"https://dataintensive.net" },
            { label:"Spanner: Google's Globally-Distributed Database", url:"https://research.google/pubs/pub39966/" }
          ]
        }
      ]},
      { week:7, title:"Consensus & Replication", topics:[
        { name:"Paxos, Raft, quorums & replication", method:"Protocol Walkthrough",
          practiceLinks:[ { label:"Raft Visualization — thesecretlivesofdata", url:"https://thesecretlivesofdata.com/raft/" }, { label:"Raft Consensus — raft.github.io", url:"https://raft.github.io" } ],
          questions:[
            "Explain Raft leader election, log replication, and safety. What guarantees commit once a log entry is replicated to a majority?",
            "What is a quorum (W + R > N)? Configure a 5-replica system for read-heavy vs write-heavy workloads.",
            "Why is Paxos considered hard to implement correctly, and how does Raft trade theoretical elegance for understandability?",
            "How does a split-brain occur and how do consensus + fencing tokens prevent two leaders from corrupting state?"
          ],
          testMethod:"Trace a Raft cluster through a leader failure and recovery, showing term changes and log convergence. Mentor review on safety reasoning.",
          testLinks:[ { label:"Raft paper (In Search of an Understandable Consensus)", url:"https://raft.github.io/raft.pdf" } ],
          sources:[
            { label:"In Search of an Understandable Consensus Algorithm (Raft)", url:"https://raft.github.io/raft.pdf" },
            { label:"Paxos Made Simple — Lamport", url:"https://lamport.azurewebsites.net/pubs/paxos-simple.pdf" },
            { label:"MIT 6.824 — Distributed Systems (free)", url:"https://pdos.csail.mit.edu/6.824/" }
          ]
        }
      ]},
      { week:8, title:"Failure Detection & Fault Tolerance", topics:[
        { name:"Failure models, gossip & fault tolerance", method:"Failure Scenario Design",
          practiceLinks:[ { label:"SWIM / gossip protocols overview", url:"https://www.brianstorti.com/swim/" } ],
          questions:[
            "Differentiate crash, omission, timing, and Byzantine failures. Which can typical cloud systems ignore, and which can't they?",
            "How do heartbeats and phi-accrual failure detectors balance fast detection against false positives?",
            "Explain how gossip/SWIM membership protocols scale failure detection to thousands of nodes.",
            "Design retry + timeout + idempotency so transient failures don't cause duplicate side effects. Where do you add jitter and backoff?"
          ],
          testMethod:"Design the fault-tolerance strategy (detection, retries, timeouts, idempotency) for a payment call chain and justify each parameter. Assessed on correctness and safety.",
          testLinks:[ { label:"AWS — Timeouts, retries, backoff with jitter", url:"https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/" } ],
          sources:[
            { label:"AWS Builders' Library", url:"https://aws.amazon.com/builders-library/" },
            { label:"Designing Data-Intensive Applications — Ch.8", url:"https://dataintensive.net" },
            { label:"SWIM Membership Protocol", url:"https://www.brianstorti.com/swim/" }
          ]
        }
      ]}
    ]
  },
  {
    id:2, label:"Month 3", theme:"System Design Building Blocks", color:"#B45309",
    certifications:[
      { label:"AWS Certified Solutions Architect — Associate", issuer:"Amazon Web Services", url:"https://aws.amazon.com/certification/certified-solutions-architect-associate/" },
      { label:"Grokking the System Design Interview", issuer:"Educative", url:"https://www.educative.io/courses/grokking-modern-system-design-interview-for-engineers-managers" }
    ],
    weeks:[
      { week:9, title:"Load Balancing & Reverse Proxies", topics:[
        { name:"L4/L7 load balancing & proxy patterns", method:"Traffic Architecture Design",
          practiceLinks:[ { label:"NGINX load balancing guide", url:"https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/" } ],
          questions:[
            "Compare L4 (transport) vs L7 (application) load balancing. When do you need L7 features like path routing or header inspection?",
            "Compare round-robin, least-connections, and consistent-hashing load balancing. Which preserves cache locality?",
            "Design a globally distributed entry point using DNS + anycast + regional load balancers. Where does TLS terminate?",
            "How do health checks, connection draining, and outlier detection keep a bad backend from taking traffic?"
          ],
          testMethod:"Design the traffic/edge architecture (DNS → LB → services) for a multi-region web app, including health checks and failover. Assessed on correctness and resilience.",
          testLinks:[ { label:"ByteByteGo — system design basics", url:"https://bytebytego.com" } ],
          sources:[
            { label:"AWS — Elastic Load Balancing docs", url:"https://docs.aws.amazon.com/elasticloadbalancing/" },
            { label:"NGINX Load Balancing", url:"https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/" },
            { label:"System Design Primer — GitHub", url:"https://github.com/donnemartin/system-design-primer" }
          ]
        }
      ]},
      { week:10, title:"Caching & CDNs", topics:[
        { name:"Cache strategies, invalidation & CDNs", method:"Caching Strategy Scenario Quiz",
          practiceLinks:[ { label:"Redis caching patterns", url:"https://redis.io/docs/latest/develop/use/patterns/" } ],
          questions:[
            "Compare cache-aside, read-through, write-through, and write-behind. Which gives strongest consistency vs highest write throughput?",
            "A read-heavy catalog suffers thundering herd on cache expiry. What is it and how do you mitigate (locking, jitter, refresh-ahead)?",
            "How does a CDN cache dynamic vs static content? Explain TTLs, cache keys, and purge/invalidation strategies.",
            "Design a multi-layer cache (browser → CDN → app → DB) for a news site and define invalidation per layer."
          ],
          testMethod:"For 4 scenarios, choose and justify a caching pattern with cache+DB interaction diagrams and an invalidation policy. Peer review.",
          testLinks:[ { label:"AWS Caching best practices", url:"https://aws.amazon.com/caching/best-practices/" } ],
          sources:[
            { label:"Redis — Caching patterns", url:"https://redis.io/docs/latest/develop/use/patterns/" },
            { label:"Cache stampede prevention", url:"https://redis.io/glossary/cache-stampede/" },
            { label:"AWS Caching best practices", url:"https://aws.amazon.com/caching/best-practices/" }
          ]
        }
      ]},
      { week:11, title:"Networking & Protocols", topics:[
        { name:"DNS, HTTP/2-3, TLS, gRPC, WebSockets", method:"Protocol Selection Exercise",
          practiceLinks:[ { label:"High Performance Browser Networking (free)", url:"https://hpbn.co" } ],
          questions:[
            "Walk through what happens from DNS resolution to first byte when a user loads a page. Where are the latency hotspots?",
            "Compare HTTP/1.1, HTTP/2 (multiplexing), and HTTP/3 (QUIC). What problem does QUIC solve over TCP?",
            "When do you choose gRPC over REST, and WebSockets/SSE over polling? Give concrete use cases.",
            "Explain the TLS 1.3 handshake and why it's faster than TLS 1.2. Where does mTLS add value?"
          ],
          testMethod:"Given 3 communication requirements (public API, internal RPC, real-time feed), pick protocols and justify. Mentor review on fit and tradeoffs.",
          testLinks:[ { label:"Cloudflare Learning Center", url:"https://www.cloudflare.com/learning/" } ],
          sources:[
            { label:"High Performance Browser Networking — Grigorik", url:"https://hpbn.co" },
            { label:"gRPC — Core Concepts", url:"https://grpc.io/docs/what-is-grpc/core-concepts/" },
            { label:"Cloudflare — What is QUIC/HTTP3", url:"https://www.cloudflare.com/learning/performance/what-is-http3/" }
          ]
        }
      ]},
      { week:12, title:"Rate Limiting, Sharding & Partitioning", topics:[
        { name:"Rate limiting algorithms & data partitioning", method:"Algorithm + Sharding Design",
          practiceLinks:[ { label:"System Design: Rate Limiter — ByteByteGo", url:"https://bytebytego.com/courses/system-design-interview/design-a-rate-limiter" } ],
          questions:[
            "Compare token bucket, leaky bucket, sliding window log, and sliding window counter. How does each handle a burst after idle?",
            "Design a distributed rate limiter across many regions without a single Redis as a SPOF. How do you reconcile counts?",
            "Compare range vs hash partitioning. How does consistent hashing minimize reshuffling when adding a shard?",
            "Detect and rebalance a hotspot partition (celebrity user / hot key). What strategies (salting, split) apply?"
          ],
          testMethod:"Design a distributed rate limiter and a sharding scheme for a 500M-row table (shard key, routing, rebalancing). Assessed on correctness and failure handling.",
          testLinks:[ { label:"Consistent Hashing — Toptal", url:"https://www.toptal.com/big-data/consistent-hashing" } ],
          sources:[
            { label:"ByteByteGo — Rate Limiter", url:"https://bytebytego.com/courses/system-design-interview/design-a-rate-limiter" },
            { label:"Consistent Hashing explained", url:"https://www.toptal.com/big-data/consistent-hashing" },
            { label:"System Design Primer — GitHub", url:"https://github.com/donnemartin/system-design-primer" }
          ]
        }
      ]}
    ]
  },
  {
    id:3, label:"Month 4", theme:"Data Storage & Modeling", color:"#065F46",
    certifications:[
      { label:"MongoDB Associate Developer", issuer:"MongoDB", url:"https://learn.mongodb.com/pages/certification-program" },
      { label:"Oracle Database SQL Certified Associate", issuer:"Oracle", url:"https://education.oracle.com/oracle-database-sql/pexam_1Z0-071" }
    ],
    weeks:[
      { week:13, title:"RDBMS Internals & Indexing", topics:[
        { name:"Query planning, indexes & EXPLAIN", method:"Query Clinic",
          practiceLinks:[ { label:"Use The Index, Luke", url:"https://use-the-index-luke.com" }, { label:"pgexercises.com", url:"https://pgexercises.com" } ],
          questions:[
            "Read an EXPLAIN ANALYZE output with a sequential scan on a 50M-row table. Which index fixes it, and why?",
            "Compare B-tree, hash, GIN, and GiST indexes. When does each apply?",
            "Why might the planner ignore an existing index? Discuss selectivity, cardinality, and covering indexes.",
            "Design the indexing strategy for a multi-tenant app where every query filters by tenant_id."
          ],
          testMethod:"Run EXPLAIN ANALYZE on 3 provided queries, propose indexes, and measure the improvement. Document the analysis.",
          testLinks:[ { label:"PostgreSQL EXPLAIN docs", url:"https://www.postgresql.org/docs/current/sql-explain.html" } ],
          sources:[
            { label:"Use The Index, Luke — Markus Winand", url:"https://use-the-index-luke.com" },
            { label:"PostgreSQL — Indexes & EXPLAIN", url:"https://www.postgresql.org/docs/current/indexes.html" },
            { label:"Database Internals — Alex Petrov", url:"https://www.oreilly.com/library/view/database-internals/9781492040330/" }
          ]
        }
      ]},
      { week:14, title:"Transactions, Isolation & MVCC", topics:[
        { name:"ACID, isolation levels & concurrency control", method:"Concurrency Scenario Lab",
          practiceLinks:[ { label:"Jepsen — consistency", url:"https://jepsen.io/consistency" } ],
          questions:[
            "Define the 4 SQL isolation levels and the anomalies each prevents (dirty/non-repeatable/phantom reads, write skew).",
            "How does PostgreSQL MVCC avoid read locks, and what is the cost (bloat, vacuum)?",
            "Construct a write-skew scenario that Serializable prevents but Snapshot Isolation does not.",
            "Design a deadlock with 2 transactions and 2 tables. How is it detected and prevented?"
          ],
          testMethod:"Given 2 concurrent transaction sequences, predict outcomes across isolation levels (fill a matrix). Assessed on correctness.",
          testLinks:[ { label:"PostgreSQL transaction isolation", url:"https://www.postgresql.org/docs/current/transaction-iso.html" } ],
          sources:[
            { label:"PostgreSQL — Transaction Isolation", url:"https://www.postgresql.org/docs/current/transaction-iso.html" },
            { label:"Designing Data-Intensive Applications — Ch.7", url:"https://dataintensive.net" },
            { label:"A Critique of ANSI SQL Isolation Levels", url:"https://www.microsoft.com/en-us/research/publication/a-critique-of-ansi-sql-isolation-levels/" }
          ]
        }
      ]},
      { week:15, title:"NoSQL Families & Polyglot Persistence", topics:[
        { name:"Key-value, document, wide-column, graph", method:"Datastore Selection Exercise",
          practiceLinks:[ { label:"DataStax Cassandra Fundamentals", url:"https://www.datastax.com/learn/cassandra-fundamentals" } ],
          questions:[
            "Map use cases to the right NoSQL family: session store, product catalog, time-series telemetry, social graph. Justify each.",
            "Why does Cassandra require query-first modeling? Design a table for 'last 24h readings by device'.",
            "When is polyglot persistence worth the operational cost vs sticking to one database? Give the decision criteria.",
            "Model a friend-of-friend recommendation. Why does a graph DB outperform recursive SQL joins here?"
          ],
          testMethod:"For 4 workloads, choose a datastore family and design the key/schema. Mentor review on access-pattern fit.",
          testLinks:[ { label:"Cassandra data modeling", url:"https://cassandra.apache.org/doc/latest/cassandra/data_modeling/" } ],
          sources:[
            { label:"NoSQL Distilled — Sadalage & Fowler", url:"https://martinfowler.com/books/nosql.html" },
            { label:"Apache Cassandra — Data Modeling", url:"https://cassandra.apache.org/doc/latest/cassandra/data_modeling/" },
            { label:"MongoDB — Data Modeling docs", url:"https://www.mongodb.com/docs/manual/data-modeling/" }
          ]
        }
      ]},
      { week:16, title:"DB Replication, Sharding & Consistency", topics:[
        { name:"Leader/follower, multi-leader, sharding", method:"Replication Topology Design",
          practiceLinks:[ { label:"Vitess — MySQL sharding", url:"https://vitess.io/docs/" } ],
          questions:[
            "Compare single-leader, multi-leader, and leaderless replication. What conflict problems does each introduce?",
            "Explain replication lag and read-your-writes / monotonic-reads consistency. How do you guarantee them for a user?",
            "Design sharding for a global app with data residency requirements (EU data stays in EU). How does this constrain the shard key?",
            "How do distributed SQL databases (Spanner, CockroachDB, Vitess) provide horizontal scale with transactions?"
          ],
          testMethod:"Design a replication + sharding topology for a stated workload including failover and consistency guarantees. Assessed on correctness and tradeoff clarity.",
          testLinks:[ { label:"CockroachDB architecture docs", url:"https://www.cockroachlabs.com/docs/stable/architecture/overview.html" } ],
          sources:[
            { label:"Designing Data-Intensive Applications — Ch.5/6", url:"https://dataintensive.net" },
            { label:"Vitess — Sharding concepts", url:"https://vitess.io/docs/concepts/sharding/" },
            { label:"Spanner paper — Google Research", url:"https://research.google/pubs/pub39966/" }
          ]
        }
      ]}
    ]
  },
  {
    id:4, label:"Month 5", theme:"Microservices & Service Architecture", color:"#B91C1C",
    certifications:[
      { label:"iSAQB CPSA — Advanced Level", issuer:"iSAQB", url:"https://www.isaqb.org/certifications/cpsa-certifications/cpsa-advanced-level/" },
      { label:"AWS Solutions Architect — Associate", issuer:"Amazon Web Services", url:"https://aws.amazon.com/certification/certified-solutions-architect-associate/" }
    ],
    weeks:[
      { week:17, title:"Service Decomposition & DDD", topics:[
        { name:"Bounded contexts, aggregates & ubiquitous language", method:"Context Mapping Workshop",
          practiceLinks:[ { label:"Context Mapper", url:"https://contextmapper.org" }, { label:"DDD Crew resources", url:"https://github.com/ddd-crew" } ],
          questions:[
            "Draw a bounded-context map for an e-commerce system. Mark relationship types (Shared Kernel, Customer-Supplier, ACL).",
            "What is an Aggregate Root, and why must you never hold a reference across aggregate boundaries?",
            "How do you find service boundaries using event storming? What signals a wrong cut?",
            "When should you NOT split into microservices? Make the case for a modular monolith."
          ],
          testMethod:"Produce a context map with relationship types and aggregate boundaries for a given domain. Mentor review on DDD correctness.",
          testLinks:[ { label:"DDD sample app — GitHub", url:"https://github.com/citerus/dddsample-core" } ],
          sources:[
            { label:"Domain-Driven Design — Eric Evans", url:"https://www.domainlanguage.com/ddd/" },
            { label:"Implementing DDD — Vaughn Vernon", url:"https://vaughnvernon.com/books/implementing-domain-driven-design/" },
            { label:"microservices.io — patterns", url:"https://microservices.io/patterns/index.html" }
          ]
        }
      ]},
      { week:18, title:"Inter-Service Communication", topics:[
        { name:"Sync vs async, REST, gRPC, messaging", method:"Communication Design Exercise",
          practiceLinks:[ { label:"gRPC quickstart", url:"https://grpc.io/docs/languages/go/quickstart/" } ],
          questions:[
            "When should two services talk synchronously vs asynchronously? What failure modes does sync coupling create?",
            "Design a .proto contract for an OrderService and explain backward-compatible schema evolution rules.",
            "How do you prevent a slow downstream service from cascading failures upstream (timeouts, bulkheads, circuit breakers)?",
            "Compare orchestration vs choreography for a multi-service workflow. Tradeoffs in coupling and observability?"
          ],
          testMethod:"Design the communication style + contracts for a 4-service flow and justify sync/async choices. Peer review on coupling and resilience.",
          testLinks:[ { label:"REST vs gRPC — InfoQ", url:"https://www.infoq.com/articles/rest-vs-grpc/" } ],
          sources:[
            { label:"Building Microservices — Sam Newman", url:"https://www.oreilly.com/library/view/building-microservices/9781492034018/" },
            { label:"gRPC — Core Concepts", url:"https://grpc.io/docs/what-is-grpc/core-concepts/" },
            { label:"microservices.io — communication patterns", url:"https://microservices.io/patterns/index.html" }
          ]
        }
      ]},
      { week:19, title:"API Gateway & Service Mesh", topics:[
        { name:"Gateways, sidecars & traffic management", method:"Mesh Architecture Review",
          practiceLinks:[ { label:"Istio getting started", url:"https://istio.io/latest/docs/setup/getting-started/" } ],
          questions:[
            "What concerns belong at the API gateway (auth, rate limiting, routing) vs the service mesh (mTLS, retries, telemetry)?",
            "Explain the sidecar proxy pattern and its performance and operational costs.",
            "How does a mesh implement mTLS, traffic splitting (canary), and retries without app code changes?",
            "Compare Istio vs Linkerd on complexity, overhead, and feature set. When is a mesh overkill?"
          ],
          testMethod:"Design the gateway + mesh overlay for a microservice system with traffic, security, and observability policies. Mentor review.",
          testLinks:[ { label:"Service mesh comparison", url:"https://servicemesh.es" } ],
          sources:[
            { label:"Istio — Concepts", url:"https://istio.io/latest/docs/concepts/what-is-istio/" },
            { label:"Linkerd — Architecture", url:"https://linkerd.io/2/reference/architecture/" },
            { label:"Kong / API Gateway patterns", url:"https://konghq.com/learning-center/api-gateway/what-is-an-api-gateway" }
          ]
        }
      ]},
      { week:20, title:"Distributed Data: Saga, Outbox, CQRS", topics:[
        { name:"Saga, transactional outbox & CQRS", method:"Failure Scenario Analysis",
          practiceLinks:[ { label:"Saga — microservices.io", url:"https://microservices.io/patterns/data/saga.html" }, { label:"Debezium tutorial (CDC)", url:"https://debezium.io/documentation/reference/stable/tutorial.html" } ],
          questions:[
            "Design a Saga for Place Order → Reserve Inventory → Charge → Ship and define compensations for a payment failure.",
            "Why does writing to a DB and publishing an event risk inconsistency, and how does the transactional outbox + CDC fix it?",
            "Choreography vs orchestration Saga: list 3 criteria for choosing each.",
            "Apply CQRS with separate read models. How do you handle eventual consistency between write and read sides?"
          ],
          testMethod:"Draw happy-path + 2 failure-path sequence diagrams for a Saga with compensations, plus an outbox design. Assessed on correctness.",
          testLinks:[ { label:"Outbox pattern — Gunnar Morling", url:"https://debezium.io/blog/2019/02/19/reliable-microservices-data-exchange-with-the-outbox-pattern/" } ],
          sources:[
            { label:"Saga Pattern — Chris Richardson", url:"https://microservices.io/patterns/data/saga.html" },
            { label:"Transactional Outbox — microservices.io", url:"https://microservices.io/patterns/data/transactional-outbox.html" },
            { label:"CQRS — Microsoft Azure docs", url:"https://learn.microsoft.com/en-us/azure/architecture/patterns/cqrs" }
          ]
        }
      ]}
    ]
  },
  {
    id:5, label:"Month 6", theme:"Messaging, Streaming & Event-Driven", color:"#C2410C",
    certifications:[
      { label:"Confluent Certified Developer for Apache Kafka (CCDAK)", issuer:"Confluent", url:"https://www.confluent.io/certification/" },
      { label:"Confluent Certified Administrator (CCAAK)", issuer:"Confluent", url:"https://www.confluent.io/certification/" }
    ],
    weeks:[
      { week:21, title:"Message Brokers & Queues", topics:[
        { name:"Queues, exchanges, DLX & delivery semantics", method:"Topology Design Exercise",
          practiceLinks:[ { label:"RabbitMQ tutorials", url:"https://www.rabbitmq.com/tutorials" } ],
          questions:[
            "Design a RabbitMQ topology for email/SMS/push notifications using exchanges, queues, and bindings.",
            "What is a Dead Letter Exchange? Design a retry-with-backoff strategy using DLX and TTLs.",
            "Compare at-most-once, at-least-once, and exactly-once delivery. Which is the realistic default and why?",
            "A queue grows unbounded. List causes (slow consumer, poison message) and remedies."
          ],
          testMethod:"Draw a broker topology for a provided scenario including DLX and retry. Peer review on correctness and back-pressure handling.",
          testLinks:[ { label:"RabbitMQ — DLX docs", url:"https://www.rabbitmq.com/docs/dlx" } ],
          sources:[
            { label:"RabbitMQ — Tutorials & AMQP concepts", url:"https://www.rabbitmq.com/tutorials/amqp-concepts" },
            { label:"Enterprise Integration Patterns", url:"https://www.enterpriseintegrationpatterns.com/patterns/messaging/" },
            { label:"AWS — SQS/SNS docs", url:"https://docs.aws.amazon.com/sqs/" }
          ]
        }
      ]},
      { week:22, title:"Apache Kafka Internals", topics:[
        { name:"Partitions, offsets, ISR & exactly-once", method:"Kafka Internals Deep Dive",
          practiceLinks:[ { label:"Confluent — Kafka tutorials", url:"https://developer.confluent.io/tutorials/" } ],
          questions:[
            "Explain partitions, replication, and the ISR list. What happens when a broker drops out of ISR?",
            "A topic has 6 partitions and 3 consumers. How are partitions assigned, and what happens when a 4th joins?",
            "At what granularity does Kafka guarantee ordering, and what breaks it? How does keying preserve order?",
            "How do idempotent producers + transactions enable exactly-once processing end-to-end? Which configs?"
          ],
          testMethod:"Given a cluster config, predict behavior under broker failure and consumer rebalancing scenarios. Assessed on correctness.",
          testLinks:[ { label:"Kafka — exactly-once (Confluent)", url:"https://www.confluent.io/blog/exactly-once-semantics-are-possible-heres-how-apache-kafka-does-it/" } ],
          sources:[
            { label:"Kafka: The Definitive Guide (free)", url:"https://www.confluent.io/resources/kafka-the-definitive-guide/" },
            { label:"Kafka — Design docs", url:"https://kafka.apache.org/documentation/#design" },
            { label:"The Log — Jay Kreps", url:"https://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying" }
          ]
        }
      ]},
      { week:23, title:"Event Sourcing & CQRS", topics:[
        { name:"Event sourcing, projections & CQRS", method:"Event Model Design",
          practiceLinks:[ { label:"EventStoreDB tutorials", url:"https://developers.eventstore.com" } ],
          questions:[
            "Model a bank account with event sourcing. List events and explain how current balance is rebuilt.",
            "What is a projection, and how do you rebuild a corrupted one safely while serving traffic?",
            "When is event sourcing overkill? Give 3 cases where plain CRUD is clearly better.",
            "How do you handle event schema evolution (upcasting) when old event shapes no longer apply?"
          ],
          testMethod:"Design an event-sourced domain: events, commands, and 2 projections. Peer review on completeness and correctness.",
          testLinks:[ { label:"Event Sourcing — Martin Fowler", url:"https://martinfowler.com/eaaDev/EventSourcing.html" } ],
          sources:[
            { label:"Event Sourcing — Martin Fowler", url:"https://martinfowler.com/eaaDev/EventSourcing.html" },
            { label:"CQRS Journey — Microsoft (free)", url:"https://learn.microsoft.com/en-us/previous-versions/msp-n-p/jj554200(v=pandp.10)" },
            { label:"EventStoreDB — docs", url:"https://developers.eventstore.com" }
          ]
        }
      ]},
      { week:24, title:"Stream Processing", topics:[
        { name:"Flink/Kafka Streams: windows, watermarks, state", method:"Streaming Pipeline Design",
          practiceLinks:[ { label:"Apache Flink — free training", url:"https://nightlies.apache.org/flink/flink-docs-stable/docs/learn-flink/overview/" } ],
          questions:[
            "Differentiate event time vs processing time. When does the difference cause wrong results?",
            "Design a job that flags 3+ transactions over $500 within 5 minutes from one card. What window and state?",
            "What is a watermark, and how does it bound waiting for late events?",
            "Explain checkpointing / changelog state and how it gives exactly-once fault tolerance."
          ],
          testMethod:"Write pseudocode for a stateful streaming job with windowing and watermarks. Peer review on window semantics and state.",
          testLinks:[ { label:"Flink training exercises", url:"https://github.com/apache/flink-training" } ],
          sources:[
            { label:"Streaming Systems — O'Reilly", url:"https://www.oreilly.com/library/view/streaming-systems/9781491983867/" },
            { label:"Apache Flink — Concepts", url:"https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/overview/" },
            { label:"Kafka Streams — Confluent course", url:"https://developer.confluent.io/courses/kafka-streams/get-started/" }
          ]
        }
      ]}
    ]
  },
  {
    id:6, label:"Month 7", theme:"Scalability & Performance", color:"#0E7490",
    certifications:[
      { label:"AWS Solutions Architect — Professional", issuer:"Amazon Web Services", url:"https://aws.amazon.com/certification/certified-solutions-architect-professional/" },
      { label:"Grokking Modern System Design", issuer:"Educative", url:"https://www.educative.io/courses/grokking-modern-system-design-interview-for-engineers-managers" }
    ],
    weeks:[
      { week:25, title:"Scaling Strategies & Statelessness", topics:[
        { name:"Vertical/horizontal scaling & stateless design", method:"Scaling Decision Exercise",
          practiceLinks:[ { label:"AWS Well-Architected — Performance", url:"https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency-pillar/welcome.html" } ],
          questions:[
            "Your primary DB hits CPU limits. Walk the decision: vertical scale vs read replicas vs sharding. What metrics drive it?",
            "Why is statelessness key to horizontal scaling? How do you externalize session/state, and what are the tradeoffs?",
            "Design auto-scaling policies (target tracking vs step scaling). How do you avoid flapping and cold-start storms?",
            "What are the hard limits of vertical scaling, and what signals tell you to switch strategy?"
          ],
          testMethod:"Produce before/after architecture diagrams for a scaling scenario, identifying failure points. Assessed on correctness and completeness.",
          testLinks:[ { label:"AWS Well-Architected Labs", url:"https://www.wellarchitectedlabs.com" } ],
          sources:[
            { label:"AWS Well-Architected — Performance Pillar", url:"https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency-pillar/welcome.html" },
            { label:"The Art of Scalability", url:"https://theartofscalability.com" },
            { label:"System Design Primer — Scaling", url:"https://github.com/donnemartin/system-design-primer" }
          ]
        }
      ]},
      { week:26, title:"Capacity Planning & Back-Pressure", topics:[
        { name:"Load estimation, queueing & back-pressure", method:"Capacity Model Design",
          practiceLinks:[ { label:"Latency numbers every engineer should know", url:"https://gist.github.com/jboner/2841832" } ],
          questions:[
            "Estimate the storage, QPS, and bandwidth for a URL shortener at 100M new links/month. Show your back-of-envelope math.",
            "Explain Little's Law and how queue length relates to latency and throughput. Where does it break down?",
            "What is back-pressure and how do reactive systems / bounded queues apply it to avoid overload collapse?",
            "Design a load-shedding strategy: which requests do you drop first under overload, and how?"
          ],
          testMethod:"Produce a capacity model (storage/QPS/bandwidth) and an overload-protection plan for a given system. Mentor review on realism.",
          testLinks:[ { label:"Google SRE — handling overload", url:"https://sre.google/sre-book/handling-overload/" } ],
          sources:[
            { label:"Google SRE Book — Handling Overload (free)", url:"https://sre.google/sre-book/handling-overload/" },
            { label:"Latency numbers — Jeff Dean", url:"https://gist.github.com/jboner/2841832" },
            { label:"Reactive Manifesto", url:"https://www.reactivemanifesto.org" }
          ]
        }
      ]},
      { week:27, title:"Performance Testing & Profiling", topics:[
        { name:"Load testing, percentiles & profiling", method:"Performance Test Design",
          practiceLinks:[ { label:"k6 load testing", url:"https://k6.io/docs/" } ],
          questions:[
            "Why are P95/P99 latencies more meaningful than averages for user-facing systems? What is tail latency amplification?",
            "Design a load test plan for an API: workload model, ramp, think time, and pass/fail SLOs.",
            "Differentiate load, stress, soak, and spike testing. What does each reveal?",
            "You found a CPU hotspot via a flame graph. Walk through diagnosing and fixing an N+1 query under load."
          ],
          testMethod:"Write a load-test plan with workload model and SLO thresholds, then interpret a provided latency distribution. Assessed on rigor.",
          testLinks:[ { label:"Brendan Gregg — Flame Graphs", url:"https://www.brendangregg.com/flamegraphs.html" } ],
          sources:[
            { label:"k6 — Load testing docs", url:"https://k6.io/docs/" },
            { label:"Systems Performance — Brendan Gregg", url:"https://www.brendangregg.com/systems-performance-2nd-edition-book.html" },
            { label:"The Tail at Scale — Dean & Barroso", url:"https://research.google/pubs/pub40801/" }
          ]
        }
      ]},
      { week:28, title:"Read/Write Optimization", topics:[
        { name:"Materialized views, denormalization & write paths", method:"Optimization Design Exercise",
          practiceLinks:[ { label:"Redis — data structures", url:"https://redis.io/docs/latest/develop/data-types/" } ],
          questions:[
            "When is denormalization the right call, and what consistency cost does it impose? How do you keep copies in sync?",
            "Design a read path using materialized views / precomputed aggregates for an analytics dashboard with 10M rows.",
            "Compare write-optimized (LSM-tree) vs read-optimized (B-tree) storage. Which database for a write-heavy feed?",
            "Design a leaderboard for 10M users with real-time updates. Which data structures and why?"
          ],
          testMethod:"Optimize a read-heavy and a write-heavy scenario; document data structures, denormalization, and tradeoffs. Mentor review.",
          testLinks:[ { label:"Designing Data-Intensive Apps — storage", url:"https://dataintensive.net" } ],
          sources:[
            { label:"Designing Data-Intensive Applications — Ch.3", url:"https://dataintensive.net" },
            { label:"Redis — Data types", url:"https://redis.io/docs/latest/develop/data-types/" },
            { label:"Database Internals — Alex Petrov", url:"https://www.oreilly.com/library/view/database-internals/9781492040330/" }
          ]
        }
      ]}
    ]
  },
  {
    id:7, label:"Month 8", theme:"Reliability, Resilience & Observability", color:"#4338CA",
    certifications:[
      { label:"SRE Foundation", issuer:"DevOps Institute", url:"https://www.devopsinstitute.com/certifications/sre-foundation/" },
      { label:"Google Professional Cloud DevOps Engineer", issuer:"Google Cloud", url:"https://cloud.google.com/learn/certification/cloud-devops-engineer" }
    ],
    weeks:[
      { week:29, title:"SRE: SLI/SLO/SLA & Error Budgets", topics:[
        { name:"Service levels & error budgets", method:"SRE Simulation",
          practiceLinks:[ { label:"Google SRE Workbook — SLOs", url:"https://sre.google/workbook/implementing-slos/" } ],
          questions:[
            "Define SLI, SLO, and SLA precisely. For 99.9% availability, how many minutes/month of downtime is allowed?",
            "Define 3 good SLIs for an API and explain how each is measured (events good/total).",
            "A service had two outages (15m, 30m) this month under a 99.9% SLO. Is the error budget exhausted? Show the math.",
            "What actions does an error-budget policy trigger when the budget burns too fast?"
          ],
          testMethod:"Given a month of incidents, compute error-budget consumption, decide SLO compliance, and outline a postmortem. Assessed on correctness.",
          testLinks:[ { label:"Google SRE Book — Embracing Risk", url:"https://sre.google/sre-book/embracing-risk/" } ],
          sources:[
            { label:"Google SRE Book (free)", url:"https://sre.google/sre-book/table-of-contents/" },
            { label:"Google SRE Workbook — Implementing SLOs", url:"https://sre.google/workbook/implementing-slos/" },
            { label:"SLI/SLO/SLA — Atlassian", url:"https://www.atlassian.com/incident-management/kpis/sla-vs-slo-vs-sli" }
          ]
        }
      ]},
      { week:30, title:"Resilience Patterns", topics:[
        { name:"Circuit breaker, bulkhead, retry, timeout", method:"Resilience Design Exercise",
          practiceLinks:[ { label:"Resilience4j docs", url:"https://resilience4j.readme.io" } ],
          questions:[
            "Explain the circuit breaker states (closed/open/half-open). What thresholds trip and reset it?",
            "How does the bulkhead pattern isolate failures? Design pool isolation for a service calling 3 dependencies.",
            "Design retry with exponential backoff + jitter. Why is naive retry dangerous during an outage?",
            "How do you prevent retry storms and metastable failures? What guardrails (deadlines, hedging) help?"
          ],
          testMethod:"Design a resilient call chain with circuit breakers, bulkheads, timeouts, and retries; justify each parameter. Mentor review.",
          testLinks:[ { label:"AWS — Timeouts, retries, backoff", url:"https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/" } ],
          sources:[
            { label:"Release It! — Michael Nygard", url:"https://pragprog.com/titles/mnee2/release-it-second-edition/" },
            { label:"AWS Builders' Library", url:"https://aws.amazon.com/builders-library/" },
            { label:"Resilience4j — Patterns", url:"https://resilience4j.readme.io" }
          ]
        }
      ]},
      { week:31, title:"Observability", topics:[
        { name:"Metrics, logs & distributed tracing", method:"Trace Analysis Exercise",
          practiceLinks:[ { label:"OpenTelemetry demo", url:"https://opentelemetry.io/docs/demo/" } ],
          questions:[
            "Differentiate the three pillars (metrics, logs, traces). Which answers 'why is this one request slow'?",
            "A request takes 3s but each service reports <100ms. How does distributed tracing pinpoint the gap?",
            "How is trace context propagated across HTTP and message-queue boundaries (W3C traceparent)?",
            "What is sampling, and why not trace 100% in production? Compare head vs tail sampling."
          ],
          testMethod:"Analyze a provided trace with a latency anomaly; find the bottleneck, root cause, and a fix. Written report.",
          testLinks:[ { label:"Jaeger — getting started", url:"https://www.jaegertracing.io/docs/latest/getting-started/" } ],
          sources:[
            { label:"OpenTelemetry — docs", url:"https://opentelemetry.io/docs/" },
            { label:"Observability Engineering — O'Reilly", url:"https://www.oreilly.com/library/view/observability-engineering/9781492076438/" },
            { label:"Jaeger — Architecture", url:"https://www.jaegertracing.io/docs/latest/architecture/" }
          ]
        }
      ]},
      { week:32, title:"Chaos Engineering & Incident Management", topics:[
        { name:"Fault injection, game days & postmortems", method:"Chaos Experiment Design",
          practiceLinks:[ { label:"Principles of Chaos Engineering", url:"https://principlesofchaos.org" } ],
          questions:[
            "Design a chaos experiment: hypothesis, steady-state metric, blast radius, and abort conditions for killing an AZ.",
            "Walk an incident lifecycle: detect → triage → mitigate → resolve → postmortem. What roles (IC, comms) exist?",
            "Why are blameless postmortems essential? What does a good one capture beyond the timeline?",
            "What are leading vs lagging reliability indicators, and how do game days surface latent risks?"
          ],
          testMethod:"Design a chaos experiment and write a blameless postmortem for a provided incident. Assessed on safety and learning quality.",
          testLinks:[ { label:"Chaos Toolkit", url:"https://chaostoolkit.org" } ],
          sources:[
            { label:"Principles of Chaos Engineering", url:"https://principlesofchaos.org" },
            { label:"Google SRE — Postmortem culture", url:"https://sre.google/sre-book/postmortem-culture/" },
            { label:"Chaos Engineering — O'Reilly", url:"https://www.oreilly.com/library/view/chaos-engineering/9781492043850/" }
          ]
        }
      ]}
    ]
  },
  {
    id:8, label:"Month 9", theme:"Security Architecture", color:"#9D174D",
    certifications:[
      { label:"CISSP", issuer:"ISC2", url:"https://www.isc2.org/certifications/cissp" },
      { label:"CCSP — Certified Cloud Security Professional", issuer:"ISC2", url:"https://www.isc2.org/certifications/ccsp" },
      { label:"AWS Certified Security — Specialty", issuer:"Amazon Web Services", url:"https://aws.amazon.com/certification/certified-security-specialty/" }
    ],
    weeks:[
      { week:33, title:"AuthN/AuthZ: OAuth2, OIDC, JWT, mTLS", topics:[
        { name:"Identity, tokens & authorization flows", method:"Flow Diagram + Security Review",
          practiceLinks:[ { label:"OAuth 2.0 Playground", url:"https://developers.google.com/oauthplayground/" }, { label:"jwt.io debugger", url:"https://jwt.io" } ],
          questions:[
            "Draw the OAuth2 Authorization Code flow with PKCE. Where can attacks occur at each step?",
            "Differentiate authentication (OIDC) from authorization (OAuth2). What does an ID token vs access token represent?",
            "A JWT is stolen. What mitigations (short TTL, rotation, audience, revocation) limit the blast radius?",
            "When is mTLS required over TLS + bearer tokens? Give 2 production scenarios."
          ],
          testMethod:"Produce a sequence diagram for OAuth2 + refresh token rotation and identify 3 vulnerabilities in a provided auth design. Security review.",
          testLinks:[ { label:"OAuth 2.0 — RFC 6749", url:"https://datatracker.ietf.org/doc/html/rfc6749" } ],
          sources:[
            { label:"OAuth 2.0 — RFC 6749", url:"https://datatracker.ietf.org/doc/html/rfc6749" },
            { label:"OpenID Connect — spec", url:"https://openid.net/developers/how-connect-works/" },
            { label:"JWT Best Practices — Auth0", url:"https://auth0.com/blog/a-look-at-the-latest-draft-for-jwt-bcp/" }
          ]
        }
      ]},
      { week:34, title:"Zero Trust & Network Security", topics:[
        { name:"Zero trust principles & segmentation", method:"Security Architecture Review",
          practiceLinks:[ { label:"NIST SP 800-207", url:"https://csrc.nist.gov/pubs/sp/800/207/final" } ],
          questions:[
            "What does 'never trust, always verify' mean architecturally, and how does it change network design vs perimeter security?",
            "Design zero-trust access for engineers reaching production databases: identity, device posture, and just-in-time access.",
            "Explain micro-segmentation and how it limits lateral movement after a breach.",
            "How does Google BeyondCorp work, and what are its core components?"
          ],
          testMethod:"Design a zero-trust architecture for a company scenario (identity, device, network, app controls). Security review with mentor.",
          testLinks:[ { label:"CISA Zero Trust Maturity Model", url:"https://www.cisa.gov/zero-trust-maturity-model" } ],
          sources:[
            { label:"NIST SP 800-207 — Zero Trust Architecture", url:"https://csrc.nist.gov/pubs/sp/800/207/final" },
            { label:"BeyondCorp — Google Research", url:"https://research.google/pubs/beyondcorp-a-new-approach-to-enterprise-security/" },
            { label:"CISA — Zero Trust Maturity Model", url:"https://www.cisa.gov/zero-trust-maturity-model" }
          ]
        }
      ]},
      { week:35, title:"Cryptography & Secrets Management", topics:[
        { name:"Encryption, key management & secrets", method:"Crypto Design Exercise",
          practiceLinks:[ { label:"HashiCorp Vault tutorials", url:"https://developer.hashicorp.com/vault/tutorials" } ],
          questions:[
            "Differentiate encryption at rest, in transit, and in use. Where does envelope encryption + a KMS fit?",
            "Symmetric vs asymmetric crypto: when do you use each, and how does a hybrid scheme (TLS) combine them?",
            "Design secret management for a microservice fleet: storage, rotation, least privilege, and audit.",
            "Why never roll your own crypto or store passwords reversibly? Explain salting + a slow KDF (bcrypt/argon2)."
          ],
          testMethod:"Design key + secret management (KMS, rotation, access) for a multi-service system. Security review on least privilege and rotation.",
          testLinks:[ { label:"OWASP Cryptographic Storage Cheat Sheet", url:"https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html" } ],
          sources:[
            { label:"OWASP Cheat Sheet Series", url:"https://cheatsheetseries.owasp.org/" },
            { label:"HashiCorp Vault — docs", url:"https://developer.hashicorp.com/vault/docs" },
            { label:"NIST — Cryptographic Standards", url:"https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines" }
          ]
        }
      ]},
      { week:36, title:"Threat Modeling & OWASP", topics:[
        { name:"STRIDE, attack surface & OWASP Top 10", method:"Threat Modeling Workshop",
          practiceLinks:[ { label:"OWASP Threat Dragon", url:"https://owasp.org/www-project-threat-dragon/" } ],
          questions:[
            "Run STRIDE on a login + payment flow. Identify one threat per category and a mitigation.",
            "Walk the OWASP Top 10. Pick 3 and explain a concrete exploit + defense for each.",
            "What is a data flow diagram for threat modeling, and where do trust boundaries sit?",
            "Design defense-in-depth for an internet-facing API: WAF, input validation, authz, rate limiting, monitoring."
          ],
          testMethod:"Produce a threat model (DFD + STRIDE table + mitigations) for a provided system. Mentor review on coverage and prioritization.",
          testLinks:[ { label:"OWASP Top 10", url:"https://owasp.org/www-project-top-ten/" } ],
          sources:[
            { label:"OWASP — Top 10", url:"https://owasp.org/www-project-top-ten/" },
            { label:"Threat Modeling — Adam Shostack", url:"https://shostack.org/resources/threat-modeling" },
            { label:"Microsoft — Threat Modeling (STRIDE)", url:"https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats" }
          ]
        }
      ]}
    ]
  },
  {
    id:9, label:"Month 10", theme:"Cloud-Native & Infrastructure", color:"#15803D",
    certifications:[
      { label:"Certified Kubernetes Administrator (CKA)", issuer:"CNCF / Linux Foundation", url:"https://www.cncf.io/training/certification/cka/" },
      { label:"Certified Kubernetes Application Developer (CKAD)", issuer:"CNCF / Linux Foundation", url:"https://www.cncf.io/training/certification/ckad/" },
      { label:"Google Professional Cloud Architect", issuer:"Google Cloud", url:"https://cloud.google.com/learn/certification/cloud-architect" },
      { label:"Azure Solutions Architect Expert", issuer:"Microsoft", url:"https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/" }
    ],
    weeks:[
      { week:37, title:"Containers & Kubernetes", topics:[
        { name:"Containers, pods, scheduling & networking", method:"K8s Architecture Review",
          practiceLinks:[ { label:"Kubernetes — concepts", url:"https://kubernetes.io/docs/concepts/" }, { label:"killercoda K8s playground", url:"https://killercoda.com/kubernetes" } ],
          questions:[
            "Explain the K8s control plane (API server, scheduler, controller manager, etcd). What does each do?",
            "How do Services, Ingress, and the CNI provide pod networking and external access?",
            "Design resource requests/limits, HPA, and PodDisruptionBudgets for a latency-sensitive service.",
            "How do liveness/readiness/startup probes and rolling updates achieve zero-downtime deploys?"
          ],
          testMethod:"Design the K8s deployment (workloads, networking, autoscaling, resilience) for a stateful + stateless app. Mentor review.",
          testLinks:[ { label:"CKA curriculum — CNCF", url:"https://github.com/cncf/curriculum" } ],
          sources:[
            { label:"Kubernetes — Documentation", url:"https://kubernetes.io/docs/concepts/" },
            { label:"Kubernetes Up & Running — O'Reilly", url:"https://www.oreilly.com/library/view/kubernetes-up-and/9781098110192/" },
            { label:"CNCF — Cloud Native Landscape", url:"https://landscape.cncf.io/" }
          ]
        }
      ]},
      { week:38, title:"IaC & GitOps", topics:[
        { name:"Terraform, GitOps & deployment pipelines", method:"Pipeline Design Exercise",
          practiceLinks:[ { label:"Terraform — tutorials", url:"https://developer.hashicorp.com/terraform/tutorials" }, { label:"Argo CD docs", url:"https://argo-cd.readthedocs.io" } ],
          questions:[
            "What problems do IaC and immutable infrastructure solve vs manual/mutable servers? What is drift?",
            "Explain GitOps: how does a controller (Argo CD/Flux) reconcile desired state from Git to the cluster?",
            "Design blue/green and canary deployments with instant rollback and progressive traffic shifting.",
            "How do you manage Terraform state, modules, and environments safely across a team?"
          ],
          testMethod:"Design an IaC + GitOps delivery pipeline supporting canary, rollback, and multi-environment promotion. Assessed on safety and reproducibility.",
          testLinks:[ { label:"Argo Rollouts — strategies", url:"https://argo-rollouts.readthedocs.io/en/stable/concepts/" } ],
          sources:[
            { label:"Terraform — docs", url:"https://developer.hashicorp.com/terraform/docs" },
            { label:"GitOps — OpenGitOps principles", url:"https://opengitops.dev" },
            { label:"Argo CD — docs", url:"https://argo-cd.readthedocs.io" }
          ]
        }
      ]},
      { week:39, title:"Serverless & Managed Services", topics:[
        { name:"FaaS, event-driven serverless & tradeoffs", method:"Serverless Design Exercise",
          practiceLinks:[ { label:"AWS Lambda — docs", url:"https://docs.aws.amazon.com/lambda/" } ],
          questions:[
            "When is serverless (FaaS) the right choice vs containers? Discuss cold starts, concurrency limits, and cost model.",
            "Design an event-driven serverless pipeline (queue → function → store) and handle retries + DLQs.",
            "What is the 'serverless tax' — vendor lock-in, debugging, and statefulness? How do you mitigate it?",
            "How do you keep a serverless API within latency SLOs under spiky load? Provisioned concurrency vs on-demand?"
          ],
          testMethod:"Design a serverless event-driven architecture for a given workload with error handling and cost analysis. Mentor review.",
          testLinks:[ { label:"AWS Serverless Application Lens", url:"https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/welcome.html" } ],
          sources:[
            { label:"AWS — Serverless docs", url:"https://aws.amazon.com/serverless/" },
            { label:"Serverless Land — patterns", url:"https://serverlessland.com/patterns" },
            { label:"AWS Well-Architected — Serverless Lens", url:"https://docs.aws.amazon.com/wellarchitected/latest/serverless-applications-lens/welcome.html" }
          ]
        }
      ]},
      { week:40, title:"Cloud Architecture, Multi-Cloud & FinOps", topics:[
        { name:"Well-Architected, multi-cloud & cost design", method:"Cloud Cost Optimization Exercise",
          practiceLinks:[ { label:"AWS Well-Architected Labs", url:"https://www.wellarchitectedlabs.com" }, { label:"FinOps Framework", url:"https://www.finops.org/framework/" } ],
          questions:[
            "Summarize the AWS Well-Architected pillars. Which two most often conflict, and how do you balance them?",
            "A cloud bill jumped 40% last month. Design your investigation and a tagging strategy for cost attribution.",
            "When is multi-cloud worth its complexity vs a single provider? What does true portability cost?",
            "Compare on-demand, reserved/savings plans, and spot. Which workloads are spot-safe and why?"
          ],
          testMethod:"Analyze a provided cost breakdown, identify top 3 drivers, propose optimizations with estimated savings. Written report.",
          testLinks:[ { label:"AWS Cost Optimization Lab", url:"https://www.wellarchitectedlabs.com/cost/" } ],
          sources:[
            { label:"AWS Well-Architected Framework", url:"https://aws.amazon.com/architecture/well-architected/" },
            { label:"FinOps Foundation — Framework", url:"https://www.finops.org/framework/" },
            { label:"Google Cloud Architecture Framework", url:"https://cloud.google.com/architecture/framework" }
          ]
        }
      ]}
    ]
  },
  {
    id:10, label:"Month 11", theme:"Data Engineering, Analytics & ML Systems", color:"#6D28D9",
    certifications:[
      { label:"Google Professional Data Engineer", issuer:"Google Cloud", url:"https://cloud.google.com/learn/certification/data-engineer" },
      { label:"Databricks Certified Data Engineer Associate", issuer:"Databricks", url:"https://www.databricks.com/learn/certification/data-engineer-associate" },
      { label:"AWS Certified Machine Learning — Specialty", issuer:"Amazon Web Services", url:"https://aws.amazon.com/certification/certified-machine-learning-specialty/" }
    ],
    weeks:[
      { week:41, title:"Data Lakes, Warehouses & Lakehouse", topics:[
        { name:"Lake zones, warehouses & open table formats", method:"Data Platform Design",
          practiceLinks:[ { label:"Delta Lake quickstart", url:"https://docs.delta.io/latest/quick-start.html" }, { label:"Apache Iceberg getting started", url:"https://iceberg.apache.org/docs/latest/getting-started/" } ],
          questions:[
            "Design a 3-zone lake (raw/curated/consumption) for retail data. Define schemas, ownership, and access per zone.",
            "Data lake vs data warehouse vs lakehouse: what does each optimize for, and when do you need each?",
            "What do open table formats (Delta/Iceberg/Hudi) add over plain Parquet on object storage? Time travel? ACID?",
            "How do you prevent a 'data swamp'? Define governance, catalog, and lineage requirements."
          ],
          testMethod:"Design a lakehouse architecture (zones, ingestion, table format, governance) for stated volumes. Assessed on scalability and governance.",
          testLinks:[ { label:"Open table format comparison — Databricks", url:"https://www.databricks.com/blog/2022/06/30/open-source-storage-layer-comparison-delta-lake-apache-hudi-and-apache-iceberg.html" } ],
          sources:[
            { label:"Fundamentals of Data Engineering — O'Reilly", url:"https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/" },
            { label:"Delta Lake — docs", url:"https://docs.delta.io/latest/index.html" },
            { label:"Apache Iceberg — docs", url:"https://iceberg.apache.org/docs/latest/" }
          ]
        }
      ]},
      { week:42, title:"Batch & Stream Pipelines", topics:[
        { name:"Spark, dbt & ETL/ELT orchestration", method:"Pipeline Design + Code Review",
          practiceLinks:[ { label:"dbt Fundamentals (free)", url:"https://courses.getdbt.com/courses/fundamentals" }, { label:"Databricks Community Edition", url:"https://community.cloud.databricks.com" } ],
          questions:[
            "Explain Spark lazy evaluation and the difference between transformations and actions. When does execution happen?",
            "A Spark job skews — one partition takes 10x longer. How do you diagnose and fix (salting, broadcast join, repartition)?",
            "Compare ETL vs ELT. Why did ELT + warehouse compute become dominant? Where does dbt fit?",
            "Design a dbt project with staging/intermediate/mart layers, tests, and incremental models."
          ],
          testMethod:"Write Spark/dbt pseudocode for a transformation and design the orchestration DAG. Code review for shuffles, joins, and tests.",
          testLinks:[ { label:"Apache Airflow — concepts", url:"https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/index.html" } ],
          sources:[
            { label:"Spark: The Definitive Guide — O'Reilly", url:"https://www.oreilly.com/library/view/spark-the-definitive/9781491912201/" },
            { label:"dbt — Best Practices", url:"https://docs.getdbt.com/best-practices" },
            { label:"Apache Airflow — docs", url:"https://airflow.apache.org/docs/" }
          ]
        }
      ]},
      { week:43, title:"Dimensional Modeling & Analytics", topics:[
        { name:"Star/snowflake schemas & grain", method:"Data Model Design",
          practiceLinks:[ { label:"Kimball — dimensional modeling techniques", url:"https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/" } ],
          questions:[
            "Model a retail sales warehouse with a star schema. Identify facts, dimensions, and the grain.",
            "When does a snowflake schema meaningfully reduce storage, and when is the extra JOIN cost not worth it?",
            "What is a slowly changing dimension (SCD Type 1/2/3)? Model customer address history.",
            "Define the grain of a fact table for a multi-channel retailer and explain why grain comes first."
          ],
          testMethod:"Produce a star-schema ER diagram with fact/dimension tables, grain, and surrogate keys for a given domain. Peer review.",
          testLinks:[ { label:"dbt — dimensional modeling", url:"https://docs.getdbt.com/terms/dimensional-modeling" } ],
          sources:[
            { label:"The Data Warehouse Toolkit — Kimball", url:"https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/books/" },
            { label:"Kimball — Dimensional Modeling Techniques", url:"https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/" },
            { label:"dbt — Dimensional modeling", url:"https://docs.getdbt.com/terms/dimensional-modeling" }
          ]
        }
      ]},
      { week:44, title:"ML Systems & MLOps", topics:[
        { name:"Feature stores, serving & model lifecycle", method:"ML Platform Design",
          practiceLinks:[ { label:"Feast feature store", url:"https://docs.feast.dev/getting-started/quickstart" }, { label:"MLflow quickstart", url:"https://mlflow.org/docs/latest/getting-started/" } ],
          questions:[
            "Design an ML platform: data → features → training → registry → serving → monitoring. What does each stage own?",
            "What is a feature store, and how does it solve training/serving skew between offline and online paths?",
            "Compare batch vs real-time inference. Where does each fit, and how do you meet latency SLOs online?",
            "How do you detect and respond to model/data drift in production? Design the retraining trigger."
          ],
          testMethod:"Produce an end-to-end ML platform architecture diagram for a recommendation use case (batch + real-time). Mentor review on reuse and drift handling.",
          testLinks:[ { label:"Made With ML — MLOps", url:"https://madewithml.com/" } ],
          sources:[
            { label:"Designing Machine Learning Systems — Chip Huyen", url:"https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/" },
            { label:"MLflow — Model Registry", url:"https://mlflow.org/docs/latest/model-registry.html" },
            { label:"Feast — Feature Store docs", url:"https://docs.feast.dev" }
          ]
        }
      ]}
    ]
  },
  {
    id:11, label:"Month 12", theme:"Enterprise Architecture, Leadership & Capstone", color:"#1E3A8A",
    certifications:[
      { label:"TOGAF Enterprise Architecture (Foundation + Practitioner)", issuer:"The Open Group", url:"https://www.opengroup.org/togaf" },
      { label:"Zachman Enterprise Architecture Certification", issuer:"Zachman International", url:"https://www.zachman.com/certification" },
      { label:"AWS Solutions Architect — Professional", issuer:"Amazon Web Services", url:"https://aws.amazon.com/certification/certified-solutions-architect-professional/" }
    ],
    weeks:[
      { week:45, title:"Enterprise Architecture Frameworks", topics:[
        { name:"TOGAF ADM, Zachman & capability mapping", method:"EA Framework Exercise",
          practiceLinks:[ { label:"TOGAF Standard — The Open Group", url:"https://www.opengroup.org/togaf" } ],
          questions:[
            "Walk the TOGAF ADM phases (A–H). What artifact does each phase produce, and where do business vs technology concerns live?",
            "Differentiate enterprise architecture from solution architecture from software architecture. Where do the roles hand off?",
            "What is a business capability map, and how does it align IT investment to business outcomes?",
            "Critique 'big upfront EA'. How do lean/agile EA practices avoid ivory-tower architecture?"
          ],
          testMethod:"Produce a capability map and a target-state architecture vision for a business scenario using TOGAF concepts. Mentor review.",
          testLinks:[ { label:"The Open Group — TOGAF library", url:"https://www.opengroup.org/togaf-standard-version-92-and-other-supporting-publications" } ],
          sources:[
            { label:"TOGAF Standard — The Open Group", url:"https://www.opengroup.org/togaf" },
            { label:"Zachman Framework", url:"https://www.zachman.com/about-the-zachman-framework" },
            { label:"Enterprise Architecture as Strategy — Ross, Weill, Robertson", url:"https://www.hbs.edu/faculty/Pages/item.aspx?num=24437" }
          ]
        }
      ]},
      { week:46, title:"Architecture Governance & ADRs", topics:[
        { name:"Decision records, fitness functions & review boards", method:"ADR Writing Workshop",
          practiceLinks:[ { label:"ADR templates — GitHub", url:"https://github.com/joelparkerhenderson/architecture-decision-record" } ],
          questions:[
            "Write an ADR for choosing Kafka over RabbitMQ for high-throughput streaming, including the Consequences section.",
            "Design an architecture review board: gates, required artifacts, decision rights, and how to avoid bottlenecks.",
            "How do you reverse an ADR 6 months later without losing the decision history? Document the process.",
            "Write an ADR for a controversial decision (shared DB between two services), including the dissenting view."
          ],
          testMethod:"Write 2 ADRs for real decisions plus a one-page governance model. Peer review on reasoning quality and completeness.",
          testLinks:[ { label:"ADR examples — GitHub", url:"https://github.com/joelparkerhenderson/architecture-decision-record/tree/main/locales/en/examples" } ],
          sources:[
            { label:"ADR — Michael Nygard", url:"https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions" },
            { label:"Building Evolutionary Architectures", url:"https://www.oreilly.com/library/view/building-evolutionary-architectures/9781492097532/" },
            { label:"Martin Fowler — Architecture Guide", url:"https://martinfowler.com/architecture/" }
          ]
        }
      ]},
      { week:47, title:"System Design Interviews & Communication", topics:[
        { name:"Design interviews, estimation & stakeholder comms", method:"Mock Interview Practice",
          practiceLinks:[ { label:"ByteByteGo — system design", url:"https://bytebytego.com" }, { label:"Pramp — mock interviews", url:"https://www.pramp.com/dev/uc-system-design" } ],
          questions:[
            "Walk the framework for a system design interview: requirements → estimates → high-level design → deep dive → tradeoffs.",
            "Design a URL shortener end-to-end in 45 minutes. What do you cover and in what order?",
            "How do you tailor an architecture explanation for executives vs engineers? What changes?",
            "Defend a design decision under adversarial questioning. How do you handle a tradeoff you didn't initially consider?"
          ],
          testMethod:"Conduct a 45-minute mock system design interview (whiteboard + Q&A) with a peer/mentor. Assessed on structure, tradeoffs, and communication.",
          testLinks:[ { label:"System Design Primer — GitHub", url:"https://github.com/donnemartin/system-design-primer" } ],
          sources:[
            { label:"System Design Interview — Alex Xu (ByteByteGo)", url:"https://bytebytego.com" },
            { label:"System Design Primer — GitHub", url:"https://github.com/donnemartin/system-design-primer" },
            { label:"The Software Architect Elevator — Hohpe", url:"https://www.oreilly.com/library/view/the-software-architect/9781492077534/" }
          ]
        }
      ]},
      { week:48, title:"Capstone: End-to-End System Design", topics:[
        { name:"Full architecture capstone & review board", method:"Architecture Review Board",
          practiceLinks:[ { label:"Architecture Katas — Neal Ford", url:"https://nealford.com/katas/" }, { label:"Excalidraw — diagramming", url:"https://excalidraw.com" } ],
          questions:[
            "Design a system end-to-end (e.g., real-time ride-hailing or a global chat app) covering all 12 months' domains.",
            "Present to a review board: justify every major decision and survive 15 minutes of adversarial questioning.",
            "Identify the top 3 risks in your design and a mitigation for each.",
            "What would you design differently at 10x scale? At 1/10 the budget? Defend the changes."
          ],
          testMethod:"Full architecture presentation (30 min) + 15 min Q&A with senior architects. Written design doc submitted 48h prior. Pass gate: no unaddressed critical flaws.",
          testLinks:[ { label:"Architecture Katas — Neal Ford", url:"https://nealford.com/katas/" } ],
          sources:[
            { label:"ByteByteGo — System Design", url:"https://bytebytego.com" },
            { label:"Designing Data-Intensive Applications — Kleppmann", url:"https://dataintensive.net" },
            { label:"Architecture Katas — Neal Ford", url:"https://nealford.com/katas/" }
          ]
        }
      ]}
    ]
  }
];


// ─── STORAGE — localStorage (persists to disk across restarts) ───────────────
function answerKey(mIdx, wIdx, tIdx, qIdx) {
  return `sda:ans:m${mIdx}:w${wIdx}:t${tIdx}:q${qIdx}`;
}
function loadAnswer(key) {
  try { return localStorage.getItem(key) || ""; }
  catch { return ""; }
}
function saveAnswer(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}

// ─── QUESTION CARD ────────────────────────────────────────────────────────────
function QuestionCard({ question, qIdx, mIdx, wIdx, tIdx, color }) {
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState("idle");
  const timerRef = useRef(null);
  const key = answerKey(mIdx, wIdx, tIdx, qIdx);

  useEffect(() => {
    setAnswer(""); setStatus("idle");
    setAnswer(loadAnswer(key) || "");
  }, [key]);

  const handleChange = (val) => {
    setAnswer(val);
    setStatus("saving");
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      saveAnswer(key, val);
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 2000);
    }, 600);
  };

  const hasAnswer = answer.trim().length > 0;
  const statusLabel = status === "saving" ? "Saving..." : status === "saved" ? "Saved ✓" : "";
  const statusColor = status === "saved" ? "#059669" : "#94A3B8";

  return (
    <div style={{
      background:"#fff",
      border:`1.5px solid ${hasAnswer ? color+"50" : "#E2E8F0"}`,
      borderRadius:12, overflow:"hidden", marginBottom:16,
      boxShadow: hasAnswer ? `0 2px 10px ${color}12` : "0 1px 4px rgba(0,0,0,0.04)",
      transition:"border-color 0.2s, box-shadow 0.2s"
    }}>
      <div style={{ padding:"18px 22px", display:"flex", gap:16, alignItems:"flex-start", borderBottom:"1px solid #F1F5F9" }}>
        <div style={{
          width:34, height:34, borderRadius:8, flexShrink:0,
          background: hasAnswer ? color : "#F1F5F9",
          display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:13, color: hasAnswer ? "#fff" : "#94A3B8", fontWeight:800,
          transition:"background 0.2s"
        }}>Q{qIdx+1}</div>
        <p style={{ margin:0, fontSize:15, color:"#1E293B", lineHeight:1.8, paddingTop:3, fontWeight:500 }}>{question}</p>
      </div>
      <div style={{ padding:"16px 22px", background:"#FAFBFC" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
          <span style={{ fontSize:12, fontWeight:700, color:"#64748B", letterSpacing:0.5, textTransform:"uppercase" }}>Your Answer</span>
          <span style={{ fontSize:12, color:statusColor, fontWeight:500 }}>{statusLabel}</span>
        </div>
        <textarea
          value={answer}
          onChange={e => handleChange(e.target.value)}
          placeholder="Write your answer here. Explain your reasoning, include trade-offs, give concrete examples..."
          style={{
            width:"100%", minHeight:160, padding:"13px 15px",
            background:"#fff", border:`1.5px solid ${hasAnswer ? color+"40" : "#E2E8F0"}`,
            borderRadius:8, fontSize:14, color:"#1E293B", lineHeight:1.75,
            resize:"vertical", outline:"none", boxSizing:"border-box",
            fontFamily:"-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            transition:"border-color 0.2s"
          }}
          onFocus={e => e.target.style.borderColor = color}
          onBlur={e => e.target.style.borderColor = hasAnswer ? color+"40" : "#E2E8F0"}
        />
        <div style={{ display:"flex", justifyContent:"space-between", marginTop:8 }}>
          <span style={{ fontSize:12, color:"#CBD5E1" }}>
            {answer.length > 0 ? `${answer.length} characters` : "No answer yet"}
          </span>
          {hasAnswer && (
            <span style={{ fontSize:12, color:color, fontWeight:600 }}>Answered</span>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── LINK CHIP ────────────────────────────────────────────────────────────────
function LinkChip({ label, url, color }) {
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" style={{
      display:"inline-flex", alignItems:"center", gap:5, padding:"5px 12px",
      background:"#F8FAFC", border:"1px solid #E2E8F0", borderRadius:20,
      fontSize:12, color:"#475569", textDecoration:"none", fontWeight:500,
      transition:"all 0.15s"
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor=color; e.currentTarget.style.color=color; e.currentTarget.style.background=color+"10"; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor="#E2E8F0"; e.currentTarget.style.color="#475569"; e.currentTarget.style.background="#F8FAFC"; }}
    >
      &#8599; {label}
    </a>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [mIdx, setMIdx] = useState(0);
  const [wIdx, setWIdx] = useState(0);
  const [tIdx, setTIdx] = useState(0);
  const [tab,  setTab]  = useState("questions");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const month = months[mIdx];
  const week  = month.weeks[wIdx] || month.weeks[0];
  const topic = week.topics[tIdx]  || week.topics[0];
  const c     = month.color;

  function pickMonth(i) { setMIdx(i); setWIdx(0); setTIdx(0); setTab("questions"); }
  function pickWeek(i)  { setWIdx(i); setTIdx(0); setTab("questions"); }
  function pickTopic(i) { setTIdx(i); setTab("questions"); }

  const [answeredCount, setAnsweredCount] = useState(0);
  useEffect(() => {
    const results = topic.questions.map((_, qi) => loadAnswer(answerKey(mIdx, wIdx, tIdx, qi)));
    setAnsweredCount(results.filter(v => v && v.trim().length > 0).length);
  }, [mIdx, wIdx, tIdx, topic.questions.length]);

  return (
    <div style={{
      minHeight:"100vh", width:"100%", background:"#F1F5F9",
      color:"#1E293B", display:"flex", flexDirection:"column",
      fontFamily:"-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    }}>

      {/* HEADER */}
      <div style={{
        background:"#fff", borderBottom:"1.5px solid #E2E8F0",
        padding:"0 28px", display:"flex", alignItems:"center",
        justifyContent:"space-between", height:60, flexShrink:0,
        boxShadow:"0 1px 4px rgba(0,0,0,0.05)"
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:34, height:34, borderRadius:8, background:c, display:"flex", alignItems:"center", justifyContent:"center" }}>
            <span style={{ color:"#fff", fontSize:14, fontWeight:800 }}>SD</span>
          </div>
          <div>
            <div style={{ fontSize:16, fontWeight:700, color:"#0F172A" }}>System Design &amp; Architecture · Mastery Track</div>
            <div style={{ fontSize:12, color:"#94A3B8" }}>12-Month Syllabus · Knowledge · Validation · Certifications</div>
          </div>
        </div>
        <button onClick={() => setSidebarOpen(v => !v)} style={{
          padding:"7px 16px", background:"#F8FAFC", border:"1px solid #E2E8F0",
          borderRadius:8, cursor:"pointer", fontSize:13, color:"#475569", fontWeight:500
        }}>
          {sidebarOpen ? "Hide Nav" : "Show Nav"}
        </button>
      </div>

      {/* MONTH TABS */}
      <div style={{
        background:"#fff", borderBottom:"1px solid #E2E8F0",
        padding:"0 28px", display:"flex", overflowX:"auto", flexShrink:0
      }}>
        {months.map((m, i) => (
          <button key={i} onClick={() => pickMonth(i)} style={{
            padding:"14px 18px", background:"transparent", border:"none",
            cursor:"pointer", fontSize:13, fontWeight: mIdx===i ? 700 : 500,
            color: mIdx===i ? m.color : "#64748B",
            borderBottom:`3px solid ${mIdx===i ? m.color : "transparent"}`,
            whiteSpace:"nowrap", transition:"all 0.15s", flexShrink:0
          }}>
            {m.label}: {m.theme}
          </button>
        ))}
      </div>

      {/* BODY */}
      <div style={{ display:"flex", flex:1, overflow:"hidden", minHeight:0 }}>

        {/* SIDEBAR */}
        {sidebarOpen && (
          <div style={{
            width:270, flexShrink:0, background:"#fff",
            borderRight:"1.5px solid #E2E8F0", overflowY:"auto"
          }}>
            <div style={{ padding:"14px 20px 8px", fontSize:11, fontWeight:700, color:"#94A3B8", letterSpacing:1, textTransform:"uppercase" }}>
              {month.theme}
            </div>
            {month.weeks.map((w, wi) => (
              <div key={wi}>
                <button onClick={() => pickWeek(wi)} style={{
                  width:"100%", padding:"10px 20px", background: wIdx===wi ? c+"10" : "transparent",
                  border:"none", cursor:"pointer", textAlign:"left",
                  display:"flex", alignItems:"center", gap:10,
                  borderLeft:`3px solid ${wIdx===wi ? c : "transparent"}`, transition:"all 0.15s"
                }}>
                  <div style={{
                    width:28, height:28, borderRadius:6, flexShrink:0,
                    background: wIdx===wi ? c : "#F1F5F9",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:11, fontWeight:700, color: wIdx===wi ? "#fff" : "#94A3B8"
                  }}>{w.week}</div>
                  <div style={{ fontSize:13, fontWeight: wIdx===wi ? 700 : 500, color: wIdx===wi ? "#0F172A" : "#475569", lineHeight:1.3 }}>
                    {w.title}
                  </div>
                </button>
                {wIdx===wi && w.topics.map((t, ti) => (
                  <button key={ti} onClick={() => pickTopic(ti)} style={{
                    width:"100%", padding:"9px 20px 9px 61px",
                    background: tIdx===ti ? c+"08" : "transparent",
                    border:"none", cursor:"pointer", textAlign:"left",
                    borderLeft:`3px solid ${tIdx===ti ? c : "transparent"}`, transition:"all 0.12s"
                  }}>
                    <div style={{ fontSize:13, fontWeight: tIdx===ti ? 600 : 400, color: tIdx===ti ? c : "#64748B", lineHeight:1.4 }}>
                      {t.name}
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* MAIN CONTENT */}
        <div style={{ flex:1, overflowY:"auto", padding:"28px 32px", boxSizing:"border-box" }}>

          {/* Breadcrumb */}
          <div style={{ fontSize:13, color:"#94A3B8", marginBottom:16, display:"flex", gap:6, alignItems:"center", flexWrap:"wrap" }}>
            <span style={{ color:c, fontWeight:600 }}>{month.label}</span>
            <span>›</span>
            <span>Week {week.week}: {week.title}</span>
            <span>›</span>
            <span style={{ color:"#1E293B", fontWeight:500 }}>{topic.name}</span>
          </div>

          {/* Topic header */}
          <div style={{
            background:"#fff", border:"1.5px solid #E2E8F0", borderRadius:12,
            padding:"22px 26px", marginBottom:24, boxShadow:"0 1px 6px rgba(0,0,0,0.04)"
          }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", flexWrap:"wrap", gap:12 }}>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:22, fontWeight:800, color:"#0F172A", marginBottom:10 }}>{topic.name}</div>
                <div style={{
                  display:"inline-flex", padding:"5px 14px", borderRadius:20, marginBottom:12,
                  background:c+"12", border:`1px solid ${c}30`, fontSize:13, fontWeight:600, color:c
                }}>{topic.method}</div>
                {topic.practiceLinks && topic.practiceLinks.length > 0 && (
                  <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginTop:4 }}>
                    <span style={{ fontSize:12, color:"#94A3B8", alignSelf:"center" }}>Practice:</span>
                    {topic.practiceLinks.map((l, i) => <LinkChip key={i} label={l.label} url={l.url} color={c} />)}
                  </div>
                )}
              </div>
              <div style={{
                padding:"10px 18px", borderRadius:10, background:"#F8FAFC",
                border:"1px solid #E2E8F0", textAlign:"center", flexShrink:0
              }}>
                <div style={{ fontSize:22, fontWeight:800, color:"#0F172A" }}>{answeredCount}/{topic.questions.length}</div>
                <div style={{ fontSize:12, color:"#94A3B8" }}>answered</div>
              </div>
            </div>
          </div>

          {/* TABS */}
          <div style={{
            display:"flex", marginBottom:24, background:"#E2E8F0",
            borderRadius:10, padding:4, width:"fit-content", flexWrap:"wrap"
          }}>
            {[["questions","Knowledge & Questions"],["method","Validate / Test"],["certs","Certifications"],["sources","References"]].map(([v, label]) => (
              <button key={v} onClick={() => setTab(v)} style={{
                padding:"9px 20px", background: tab===v ? "#fff" : "transparent",
                color: tab===v ? "#0F172A" : "#64748B", border:"none", borderRadius:7,
                cursor:"pointer", fontSize:14, fontWeight: tab===v ? 700 : 500,
                boxShadow: tab===v ? "0 1px 4px rgba(0,0,0,0.1)" : "none", transition:"all 0.15s"
              }}>{label}</button>
            ))}
          </div>

          {/* QUESTIONS */}
          {tab === "questions" && (
            <div>
              <div style={{
                fontSize:13, color:"#1D4ED8", marginBottom:20, padding:"11px 16px",
                background:"#EFF6FF", borderRadius:8, border:"1px solid #BFDBFE",
                display:"flex", alignItems:"center", gap:8
              }}>
                <span>&#128190;</span>
                Answers are auto-saved to local storage as you type — they persist across sessions.
              </div>
              {topic.questions.map((q, qi) => (
                <QuestionCard
                  key={`${mIdx}-${wIdx}-${tIdx}-${qi}`}
                  question={q} qIdx={qi}
                  mIdx={mIdx} wIdx={wIdx} tIdx={tIdx}
                  color={c}
                />
              ))}
            </div>
          )}

          {/* TEST METHOD */}
          {tab === "method" && (
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              <div style={{
                background:"#fff", border:"1.5px solid #E2E8F0", borderRadius:12,
                padding:"24px 28px", boxShadow:"0 1px 4px rgba(0,0,0,0.04)"
              }}>
                <div style={{ fontSize:12, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:c, marginBottom:14 }}>
                  How to Validate Your Knowledge
                </div>
                <p style={{ margin:"0 0 22px", fontSize:15, color:"#334155", lineHeight:1.85 }}>{topic.testMethod}</p>
                {topic.testLinks && topic.testLinks.length > 0 && (
                  <div>
                    <div style={{ fontSize:12, fontWeight:700, color:"#94A3B8", letterSpacing:1, textTransform:"uppercase", marginBottom:10 }}>
                      Assessment & Practice Links
                    </div>
                    <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                      {topic.testLinks.map((l, i) => <LinkChip key={i} label={l.label} url={l.url} color={c} />)}
                    </div>
                  </div>
                )}
              </div>
              <div style={{ background:c+"08", border:`1.5px solid ${c}20`, borderRadius:12, padding:"18px 24px" }}>
                <div style={{ fontSize:12, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:c, marginBottom:8 }}>Evaluation Type</div>
                <div style={{ fontSize:15, color:"#334155", fontWeight:600 }}>{topic.method}</div>
              </div>
            </div>
          )}

          {/* CERTIFICATIONS */}
          {tab === "certs" && (
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <div style={{ fontSize:12, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:"#94A3B8", marginBottom:4 }}>
                Recommended Certifications · {month.theme}
              </div>
              {(month.certifications && month.certifications.length > 0) ? month.certifications.map((cert, ci) => (
                <a key={ci} href={cert.url} target="_blank" rel="noopener noreferrer"
                  style={{
                    display:"flex", alignItems:"center", gap:16, padding:"18px 22px",
                    background:"#fff", border:"1.5px solid #E2E8F0", borderRadius:10,
                    textDecoration:"none", transition:"all 0.15s", boxShadow:"0 1px 4px rgba(0,0,0,0.04)"
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor=c; e.currentTarget.style.boxShadow=`0 2px 12px ${c}22`; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor="#E2E8F0"; e.currentTarget.style.boxShadow="0 1px 4px rgba(0,0,0,0.04)"; }}
                >
                  <div style={{ width:42, height:42, borderRadius:8, flexShrink:0, background:c+"12", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, color:c }}>
                    &#127894;
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:15, fontWeight:700, color:"#0F172A", marginBottom:3 }}>{cert.label}</div>
                    <div style={{ fontSize:12.5, color:c, fontWeight:600 }}>{cert.issuer}</div>
                  </div>
                  <div style={{ width:32, height:32, borderRadius:6, background:"#F1F5F9", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, color:"#94A3B8", flexShrink:0 }}>
                    &#8599;
                  </div>
                </a>
              )) : (
                <div style={{ fontSize:14, color:"#64748B", padding:"18px 22px", background:"#fff", border:"1.5px solid #E2E8F0", borderRadius:10 }}>
                  No formal certification for this domain — it's foundational knowledge. Focus on the validation exercises and references.
                </div>
              )}
              <div style={{ fontSize:12, color:"#94A3B8", marginTop:4 }}>
                Certifications validate the whole month's theme. Use them as a capstone goal once you can answer every topic's questions.
              </div>
            </div>
          )}

          {/* SOURCES */}
          {tab === "sources" && (
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              <div style={{ fontSize:12, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:"#94A3B8", marginBottom:4 }}>
                Reference Materials
              </div>
              {topic.sources.map((s, si) => (
                <a key={si} href={s.url} target="_blank" rel="noopener noreferrer"
                  style={{
                    display:"flex", alignItems:"center", gap:16, padding:"18px 22px",
                    background:"#fff", border:"1.5px solid #E2E8F0", borderRadius:10,
                    textDecoration:"none", transition:"all 0.15s", boxShadow:"0 1px 4px rgba(0,0,0,0.04)"
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor=c; e.currentTarget.style.boxShadow=`0 2px 12px ${c}22`; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor="#E2E8F0"; e.currentTarget.style.boxShadow="0 1px 4px rgba(0,0,0,0.04)"; }}
                >
                  <div style={{ width:36, height:36, borderRadius:8, flexShrink:0, background:c+"12", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:800, color:c }}>
                    {si+1}
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:15, fontWeight:600, color:"#0F172A", marginBottom:4 }}>{s.label}</div>
                    <div style={{ fontSize:12, color:"#94A3B8", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{s.url}</div>
                  </div>
                  <div style={{ width:32, height:32, borderRadius:6, background:"#F1F5F9", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, color:"#94A3B8", flexShrink:0 }}>
                    &#8599;
                  </div>
                </a>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
