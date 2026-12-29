---
title: "Modeling Earthquake Insurance Coverage Under Uncertainty"
description: "Using scenario modeling and interpretable machine learning to explore financial resilience, household coverage and policy decisions."
slug: "earthquake-insurance-risk"
lang: "en"
tags: ["InsurTech","Machine learning","Risk modeling","Policy"]
series: "insurance-research"
canonical_url: "https://sina.engineer/blog/earthquake-insurance-risk/"
date: "2026-12-05"
short_url: "https://sina.engineer/s/431a9be2c1/"
---

My recent research explored whether natural-disaster insurance mechanisms can withstand earthquake risk while providing adequate household protection. The study was published in conference proceedings, and the findings were selected for a panel presentation.

The work brought together probabilistic catastrophe modeling, system dynamics and exploratory modeling with interpretable machine learning.

## The research question

The insurer's financial resilience and the household's protection are connected but distinct. A fund can remain financially solvent because its coverage limits are low. Higher limits can improve protection while putting unsustainable pressure on the fund.

We explored both outcomes over a twenty-year horizon across Iran's 31 provinces. The analysis covered 6,000 simulated futures, using probabilistic seismic risk and scenario assumptions. PRIM and SHAP helped identify conditions associated with important outcomes in the model.

## Coverage does not imply adequacy

Under the modeled baseline, the available coverage limit was estimated to represent less than ten percent of the reconstruction cost of an average unit. Approximately 79 percent of expected annual losses remained with households.

Increasing coverage without providing corresponding sustainable resources raised the modeled risk of a funding shortfall over the study horizon. The baseline probability of at least one shortfall in twenty years was approximately 78.5 percent, compared with about 81.6 percent under the increased-limit scenario considered.

These are results of modeled assumptions, not predictions of specific future events or guarantees of financial outcomes.

## Policy levers complement each other

The scenarios indicated that improving fulfillment of government funding commitments had a substantial effect on the fund's solvency. Automatic enrollment in supplementary coverage, with an opt-out, had a greater effect on household protection in the explored scenarios.

This suggests that the best policy conversation is not about a single intervention. A combination of financial and participation mechanisms may address the two objectives more effectively than either acting alone.

The analysis also highlighted regional differences in risk, income and expected benefits. A uniform nationwide mechanism can produce unequal outcomes if those differences are not considered.

## Why engineering belongs in the policy conversation

A model is useful when it clarifies the assumptions, uncertainties and tradeoffs that matter to decision-makers. It is less useful when its numerical output is mistaken for certainty.

For me, this project illustrates how data engineering, simulation and interpretable machine learning can support policy design. The objective is not simply to optimize a metric. It is to understand which system conditions produce an outcome and where an intervention might change it.

The results should be read within the study's assumptions and revisited as data and economic conditions change.
