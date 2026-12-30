/// This file contains the manifest of all blogs. Each blog is represented as an object with the following properties:
/// - title: The title of the blog post.
/// - date: The publication date of the blog post in YYYY-MM-DD format.
/// - slug: A URL-friendly identifier for the blog post, typically derived from the title.
/// - excerpt: A short summary or teaser of the blog post content.
/// - file: The path to the markdown file containing the full content of the blog post.

// ALWAYS ADD NEW BLOGS (BASED ON DATE) TO THE TOP OF THE LIST

const blogManifest = [
  {
    title: "Who Touched the Money? Access, Audit and a Log You Can't Quietly Edit",
    date: "2026-12-30",
    slug: "ledger-iam-access-audit",
    excerpt: "The ledger proves what happened to the money. Access control has to prove who was allowed to make it happen, and when that changed. One guard on every route, a cache that may only lag in the safe direction, and an audit log where an edited row gives itself away.",
    file: "/blogs/2026-12-30-ledger-pt-12.md"
  },
  {
    title: "A Promise No Single Bank Can Break: The SLA Report That Failed Three Times",
    date: "2026-12-26",
    slug: "ledger-sla-report",
    excerpt: "You can promise a transfer time that doesn't depend on any one bank, for routing and for definite failures. You can't for an answer the bank is still holding. How I wrote down which part is which, broke each bank eleven different ways to prove it, and failed three times before it held.",
    file: "/blogs/2026-12-26-ledger-pt-11.md"
  },
  {
    title: "Which Bank Gets Rina's Money? Measure, Shadow, Then Act",
    date: "2026-12-25",
    slug: "ledger-routing-measure-shadow-act",
    excerpt: "Choosing a bank is a money decision. How I replaced a router that always picked the same bank: measure the old one first, run the new one silently beside it for 12,003 transfers, explain every difference, and only then let it act. Plus fees, client pins, and the escape route that led back to the same broken bank.",
    file: "/blogs/2026-12-25-ledger-pt-10.md"
  },
  {
    title: "\"Unknown\" Is an Answer: Retries, Inquiries and the Double Payment You Must Not Make",
    date: "2026-12-17",
    slug: "ledger-unknown-is-an-answer",
    excerpt: "Rina's withdrawal times out. The easy fix, trying another bank, is how she gets paid twice. When a payment system may retry, when it must only ask, what it does when asking runs out, and the bank that changed its mind after we had moved on.",
    file: "/blogs/2026-12-17-ledger-pt-9.md"
  },
  {
    title: "Four Banks, Four Dialects: Translating at the Edge",
    date: "2026-12-16",
    slug: "ledger-four-banks-dialects",
    excerpt: "Every bank says the same five things in its own language. Why each one gets its own translator, the one bit that decides everything after a call, a handshake that must never run twice, and an eight-character ID that could have marked an unpaid transfer as paid.",
    file: "/blogs/2026-12-16-ledger-pt-8.md"
  },
  {
    title: "The Money Has to Leave: Payouts and the Hold You Don't Have",
    date: "2026-12-15",
    slug: "ledger-payouts-hold",
    excerpt: "Rina withdraws Rp500,000 to her account at another bank. Between the tap and the bank's notification, where is the money? Three ways to hold money when your ledger has no hold, the design document that was wrong about its own account, and the fraud rule that froze people for cashing out.",
    file: "/blogs/2026-12-15-ledger-pt-7.md"
  },
  {
    title: "When Things Break, and How You Know",
    date: "2026-11-23",
    slug: "ledger-when-things-break",
    excerpt: "A database killed mid-write, a worker that froze instead of dying, a cache outage that slowed every payment, and an auditor that checks the books every minute. How the ledger answers when it doesn't know, how it finishes what was left half-done, and the load test numbers that weren't flattering.",
    file: "/blogs/2026-11-23-ledger-pt-6.md"
  },
  {
    title: "What Must Happen Now, and What Can Happen Later: The Outbox",
    date: "2026-11-22",
    slug: "ledger-sync-async-outbox",
    excerpt: "Rina's top-up is done. Now the fraud engine, the notification and the analytics team all need to hear about it. Why a ledger can't just write to the database and then send a message, how an outbox tray fixes that, and the one-line wake-up call that made every payment wait in line.",
    file: "/blogs/2026-11-22-ledger-pt-5.md"
  },
  {
    title: "I Pressed Pay Twice: Idempotency and Concurrency",
    date: "2026-11-21",
    slug: "ledger-idempotency-concurrency",
    excerpt: "A retry has to stay a retry, and two payments can't both spend the same money. How a cloakroom ticket explains idempotency keys, why the ledger makes requests wait in line, and two bugs where my own safety rules got in the way.",
    file: "/blogs/2026-11-21-ledger-pt-4.md"
  },
  {
    title: "Your Balance Is a Story, Not a Number: Event Sourcing",
    date: "2026-11-20",
    slug: "ledger-event-sourcing",
    excerpt: "A parcel tracker doesn't store where your package is. It stores every scan, and works out the rest. Why a ledger should do the same, the life of a transaction from PENDING to SETTLED, and how to rebuild the present from the past.",
    file: "/blogs/2026-11-20-ledger-pt-3.md"
  },
  {
    title: "Never Erase, Only Add: The Double-Entry Journal",
    date: "2026-11-18",
    slug: "ledger-double-entry-journal",
    excerpt: "Why a ledger is written in ink, how a 500-year-old bookkeeping rule still catches bugs, and how you fix a mistake without deleting anything. Plus the database guard that a single TRUNCATE walked straight past.",
    file: "/blogs/2026-11-18-ledger-pt-2.md"
  },
  {
    title: "Money Doesn't Retry: Why Fintech Software Can't Just \"Try Again\"",
    date: "2026-11-18",
    slug: "ledger-money-doesnt-retry",
    excerpt: "Your app says the payment failed. Your bank says it went through. Which one is lying? Why money software plays by different rules, and the ledger I built to find out what those rules cost.",
    file: "/blogs/2026-11-18-ledger-pt-1.md"
  },
  {
    title: "What I Learned Building an Autonomous Code Agent",
    date: "2026-04-19",
    slug: "nanoclaw-lessons-learned",
    excerpt: "An honest retrospective on NanoClaw — what worked, what didn't, what I'd build differently, and what building a multi-agent system from scratch taught me about AI, engineering, and the gap between demos and daily use.",
    file: "/blogs/2026-04-19-nanoclaw-pt-7.md"
  },
  {
    title: "Staying Sane: The Unglamorous Infrastructure That Keeps the Lights On",
    date: "2026-04-19",
    slug: "nanoclaw-cost-and-safety",
    excerpt: "Cost tracking, rate limits, budget guards, emergency stops, and all the boring infrastructure that prevents an autonomous AI system from quietly ruining your evening.",
    file: "/blogs/2026-04-19-nanoclaw-pt-6.md"
  },
  {
    title: "Human-in-the-Loop: Why My Bot Asks Permission Before Pushing Code",
    date: "2026-04-19",
    slug: "nanoclaw-approval-gates",
    excerpt: "How NanoClaw waits for a human reaction without freezing, the evolution from simple emoji gates to dual-signal approval, and the bug an AI reviewer caught in the approval logic itself.",
    file: "/blogs/2026-04-19-nanoclaw-pt-5.md"
  },
  {
    title: "LLM Routing: Why I Use Three Different AI Providers (And How I Stopped Overpaying)",
    date: "2026-04-19",
    slug: "nanoclaw-llm-routing",
    excerpt: "Not every task needs the same model. How NanoClaw picks between Claude, GPT-4o, and Gemini — and the $40 mistake that made cost tracking non-negotiable.",
    file: "/blogs/2026-04-19-nanoclaw-pt-4.md"
  },
  {
    title: "From Discord Command to GitHub PR: What Actually Happens",
    date: "2026-04-21",
    slug: "nanoclaw-full-flow",
    excerpt: "A step-by-step walkthrough of what NanoClaw does when you send it a message — the happy path, the failure modes, and what the Discord thread looks like when it's working.",
    file: "/blogs/2026-04-19-nanoclaw-pt-3.md"
  },
  {
    title: "The Architecture: How Three Agents, a JSON File, and Git Worktrees Became a System",
    date: "2026-04-20",
    slug: "nanoclaw-architecture",
    excerpt: "How NanoClaw's PM → Dev → QA pipeline came together — the design decisions that worked, the ones I'd redo, and why a flat JSON file was both the best and worst choice I made.",
    file: "/blogs/2026-04-19-nanoclaw-pt-2.md"
  },
  {
    title: "I Built a Discord Bot That Writes Code and Opens PRs For Me",
    date: "2026-04-19",
    slug: "why-i-built-nanoclaw",
    excerpt: "How a side-project itch turned into a multi-agent AI system that goes from a chat message to a GitHub pull request — without me touching an IDE.",
    file: "/blogs/2026-04-19-nanoclaw-pt-1.md"
  },
  {
    slug: "hello-world",
    title: "Hello, World.",
    date: "2026-04-18",
    excerpt: "No grand plan, no content calendar — just a commitment to show up and write.",
    file: "/blogs/2026-04-18-hello-world.md"
  }, 
];

export default blogManifest;
