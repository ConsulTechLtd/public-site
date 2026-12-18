---
title: "Factory Automation Turnaround at Gousto"
summary: "Re-architected Gousto's factory automation delivery on Python and AWS, restoring execution predictability and reducing infrastructure cost."
client: "Gousto"
clientUrl: "https://www.gousto.co.uk"
role: "Technical Lead"
start: "2022-05"
end: "2022-09"
featured: false
tags: ["automation", "aws", "data-engineering", "turnaround"]
stack: ["Python", "AWS", "Glue", "Step Functions", "EC2", "S3"]
---

## Context

Gousto's meal kits move through highly automated production facilities, where
data engineering and factory automation systems underpin scheduling,
traceability and throughput. One critical automation stream was
underperforming: unpredictable execution, unreliable pipelines, and delivery
that could not be planned around.

## Approach

I stepped into the underperforming stream as Technical Lead:

- Re-architected the technical delivery paths for the factory automation
  systems, rebuilding how work moved from the factory floor through data
  processing to actionable outputs.
- Built the reworked pipeline on Python and AWS services: Glue and Crawlers
  for data cataloguing and processing, Step Functions for orchestration, EC2
  for compute, and S3 for storage.
- Re-established execution predictability: runs became scheduled, observable
  and recoverable, so the business could plan against the system instead of
  working around it.

## Outcome

- Execution predictability was restored: the automation stream ran reliably
  enough to become a dependable input to factory operations.
- Infrastructure cost came down as the re-architected pipelines replaced
  inefficient workloads.

<!-- OWNER: add real metrics if you have them (cost reduction percentage,
run-time or failure-rate improvements). -->
