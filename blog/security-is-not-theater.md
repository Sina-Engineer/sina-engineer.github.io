---
title: "Security Is Not Theater: Trust Boundaries and Honest Claims"
description: "Why video protection cannot promise absolute prevention and why security should not impose needless friction on legitimate users."
slug: "security-is-not-theater"
lang: "en"
tags: ["Security","Threat modeling","UX"]
series: "iranian-software-industry"
canonical_url: "https://sina.engineer/blog/security-is-not-theater/"
date: "2026-11-25"
short_url: "https://sina.engineer/s/b66d202589/"
---

*Part 3: Examining Iran’s software industry. This case study is intentionally generalized. It contains no target identifiers, technical reproduction procedure or private correspondence.*

A training-video service advertised extremely strong protection for its customers' content. The claim was more absolute than the architecture could reasonably support.

I investigated the distinction between the advertised protection and the actual trust boundary, then privately reported the concern. The useful lesson here is not which product it was. It is what engineers and customers should understand about the promises such products make.

## Define the protection goal

Encrypted transport and encrypted media can protect content from some forms of unauthorized access. Digital rights management (DRM) adds mechanisms for controlling authorized playback within a particular protection environment.

Neither should be represented as a promise that content can never be copied. An authorized client must ultimately be able to present the content to a viewer. The protection design can raise the effort required for misuse, limit the scope of access and support investigation, but its guarantees need a defined threat model.

## User friction is not necessarily security

Visible account information moving across a video can disrupt legitimate viewing. Restricting browser controls may also add friction without creating a meaningful access-control boundary.

Watermarking and device or session restrictions can be appropriate parts of a layered design when their objective, privacy implications and technical limits are understood. An interface obstacle is not evidence that the underlying content is protected.

## Make marketing accountable to engineering

Content creators and educators may depend on the platform to protect their income. A claim of absolute prevention can cause them to make decisions based on a risk that has not actually been eliminated.

A stronger professional practice is to describe controls accurately: what threats they address, what conditions they require, and what they do not prevent. When infrastructure constraints make standard controls impractical, communicate that limitation rather than presenting weaker measures as equivalent.

Responsible security means protecting users and being honest about risk. It does not mean making the legitimate experience harder merely to make the system look defended.
