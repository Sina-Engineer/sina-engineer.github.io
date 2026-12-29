---
title: "The Accountability Gap in Software Engineering"
description: "When engineering principles are celebrated but teams are denied the time, authority and resources to practice them."
slug: "accountability-in-software"
lang: "en"
tags: ["Culture","Leadership","Technical debt"]
series: "iranian-software-industry"
canonical_url: "https://sina.engineer/blog/accountability-in-software/"
date: "2026-11-10"
short_url: "https://sina.engineer/s/584654d721/"
---

*Part 1: Examining Iran’s software industry. This is a reflection on recurring patterns from my own professional experience, not a statistical claim about every organization. Examples have been generalized.*

We teach software engineers to care about maintainability, performance, architecture, testability and resilience. We ask about these ideas in interviews and describe them in professional writing.

Then, in many real organizations, delivery becomes the only visible measure of success.

This is not necessarily a failure of technical knowledge. It is a gap between the profession's stated principles and how an organization rewards decisions.

## An estimate is not a unilateral commitment

An estimate represents work under assumptions. Coordination, dependencies, delayed decisions, code reviews, development environments and deployment constraints all affect the result. Treating a developer's estimate as a promise independent of those conditions turns uncertainty into individual blame.

A better estimate records the assumptions, distinguishes engineering work from waiting time and changes when the circumstances change. Management is part of the delivery system, not an observer outside it.

## When temporary fixes become permanent

Sometimes a workaround is the most responsible decision. A gradual migration can reduce disruption, and a carefully scoped feature might be worth delivering before every underlying problem has been resolved.

But the viability of a temporary approach depends on ownership, resources, exit criteria and a plan. Without them, the word "temporary" merely conceals an open-ended cost.

In event-driven software, a similar problem arises when teams adopt the architectural vocabulary but postpone message ordering, retries, deduplication, contract changes and recovery. Those are not optional decorative features. They are part of making the design reliable.

## Who pays for the speed?

When an organization reports features and deadlines without tracking reliability, maintenance and team capacity, it does not eliminate the cost of its decisions. It transfers it.

Users experience poor performance and unstable behavior. Engineers inherit more complexity and the pressure of accepting decisions they believe will fail. Future teams must spend resources reconstructing why the system works the way it does.

I have found the friction especially difficult when responsibility for quality remains with engineers but authority and time to protect that quality do not.

## Leadership owns the tradeoff

Business priorities and engineering constraints are not enemies. A responsible engineering leader should make the cost of a decision visible, protect the team's long-term capacity and explain what risk is being accepted.

We need to discuss decisions in terms of actual consequences: What will be deferred? Who owns the debt? What conditions make the choice unacceptable? How will we know whether the product and team can sustain this pace?

Engineering integrity is not claiming that every decision is ideal. It is being honest about the decisions we make and remaining accountable for their effects.
