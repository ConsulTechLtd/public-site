---
title: "Developer Experience Turnaround at Interactive Investor"
summary: "Architected 'Branch Preview', an isolated micro-deployment framework that removed environment-testing bottlenecks across four agile streams at a Tier 1 investment platform."
client: "Interactive Investor"
clientUrl: "https://www.interactiveinvestor.co.uk"
role: "Engineering Manager & Technical Delivery Lead"
start: "2024-11"
end: "2026-10"
featured: false
tags: ["devex", "ci-cd", "technical-leadership", "fintech"]
stack: ["TypeScript", "Node.js", "AWS", "Docker", "CI/CD"]
# OWNER: replace the qualitative outcomes below with real metrics if you
# have them (regression cycle times, deploy frequency, lead time).
---

## Context

Interactive Investor runs its core financial applications across four
high-velocity agile streams. Feature branches awaiting QA or stakeholder
review competed for a small pool of shared test environments: deployments
collided, regression checks queued behind each other, and delivery velocity
suffered as a result.

## Approach

As Engineering Manager and Technical Delivery Lead, I architected and
deployed **Branch Preview**: an isolated micro-deployment framework that
spins up a throwaway, production-like environment per feature branch.

- Each branch gets its own preview stack, so QA, product owners and
  stakeholders can review work without waiting for a shared environment.
- Environments are created on demand and torn down on merge, keeping
  infrastructure cost proportional to active work.
- The framework was designed to fit existing delivery ceremonies and
  pipelines rather than replace them, so adoption did not disrupt the
  streams.

Alongside Branch Preview I led the technical delivery of flagship products
across the streams, including the rollout of the ii360 day-trading web
application and the architectural launch of the Managed ISA and Managed SIPP
investment pipelines.

## Outcome

- Environmental testing bottlenecks were eradicated: regression checks no
  longer queued behind shared-environment contention.
- QA regression cycles were slashed and delivery velocity accelerated
  across the four streams.
- The approach was recognised beyond delivery: I subsequently secured
  executive board approval to institutionalise a standing 10% R&D sprint
  allocation, which produced a measurable reduction in foundational legacy
  technical debt.
