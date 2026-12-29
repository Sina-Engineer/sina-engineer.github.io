---
title: "Engineering Judgment in the Age of AI"
description: "What my civil engineering background taught me about safety, rough bounds, standards and responsible AI-assisted software engineering."
slug: "engineering-judgment-ai"
lang: "en"
tags: ["AI","Architecture","Engineering judgment","Security"]
canonical_url: "https://sina.engineer/blog/engineering-judgment-ai/"
date: "2026-07-25"
short_url: "https://sina.engineer/s/f6fbc1a602/"
---

My first degree was in civil engineering. That background has been one of the most valuable parts of my software career, not because the disciplines share identical methods, but because both require judgment under uncertainty.

A calculation can be perfectly performed and still answer the wrong question. An implementation can pass its tests and still violate a critical system boundary.

## The rough-bound check

As a student, I saw instructors reject an elaborate calculation almost immediately, long before they had computed the precise result. They knew the physical scale of the problem well enough to recognize an implausible answer.

I think of this often when reviewing software. If a financial operation is unexpectedly expensive, if a database query appears to need every row, or if a proposed authorization flow exposes material that belongs behind an access boundary, I want to understand the limits before trusting the apparent result.

A useful engineering question is: *What would make this answer impossible or unacceptable?*

## Standards need a context

Civil engineering competitions also taught me that constraints matter. Designing for a controlled, single-load test is different from designing a structure exposed to repeated and unpredictable loading over its lifetime. An optimization appropriate in one context may be unacceptable in another.

Software presents similar choices. A transient cache can make one workload faster but introduce unacceptable staleness in another. A general design rule can clarify most cases while obscuring the particular risk we actually face.

## Boundaries still matter

In software reviews, I have raised concerns about putting sensitive application state into shareable URLs and moving protected configuration into a public-serving layer. Both proposals can appear reasonable from a narrow implementation perspective. The judgment lies in recognizing the privacy and access-control implications before the change ships.

I prefer to name the trust boundary, identify the sensitive data and consider ways the system might behave under unintended use. Then I can evaluate the proposed design against those conditions instead of relying on an appealing implementation.

## AI is a powerful accelerator

AI-assisted development changes the speed of tactical execution. It does not remove the need to reason about business rules, safety limits, failure modes, operational costs or user trust.

I use AI as a tool that can help explore alternatives and build implementations. I still need to decide what a successful result means, what evidence is sufficient, and which constraints cannot be sacrificed.

That is why engineering judgment matters more as implementation gets easier. Our tools can accelerate our decisions, but we remain accountable for the consequences.
