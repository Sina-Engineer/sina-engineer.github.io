---
title: "DRY Is About Knowledge, Not Repeated Lines"
description: "Knowing when not to abstract is as valuable as knowing when to recognize a shared rule."
slug: "dry-is-about-knowledge"
lang: "en"
tags: ["Architecture","Maintainability","Principles"]
canonical_url: "https://sina.engineer/blog/dry-is-about-knowledge/"
date: "2023-06-18"
short_url: "https://sina.engineer/s/49ae3ecd0e/"
---

One of my most influential engineering reads has been *The Pragmatic Programmer*. Its discussion of duplication challenges an attractive but incomplete idea: that every repeated implementation is necessarily a design problem.

The point of DRY (Don't Repeat Yourself) is not to minimize the number of visually similar lines at all costs. It is to avoid having multiple independent representations of the same knowledge.

## A difference in responsibility

Consider a system with a minimum account balance and a minimum purchase amount. Today both might be checked against zero. Tomorrow the account may require a reserve while purchases follow a payment-provider policy. If the two rules were merged merely because their initial expressions were identical, we would make independent business concepts depend on each other.

By contrast, if several purchase operations implement the same minimum purchase rule separately, there is a legitimate reason to centralize that rule. A business-policy change should have one authoritative place to occur.

## An abstraction must justify itself

Before extracting a shared module, I ask:

- Do these callers represent the same business decision, or do they happen to have similar code today?
- Should a change in one necessarily change the others?
- Does the proposed name describe stable knowledge, or merely summarize an implementation?
- Who owns the resulting dependency and how will it evolve?

Sometimes two small functions are easier to maintain than a shared abstraction with branching behavior. Sometimes a domain rule absolutely needs one authoritative implementation. The decision depends on the system, the expected changes and ownership.

Patterns, principles and metrics are tools for thinking. None substitutes for understanding the domain. Knowing when to avoid a pattern deserves just as much attention as knowing how to implement it.

*Reading note: this article reflects on the distinction discussed in the book's chapter on pragmatic approaches; the example here is original.*
