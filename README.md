---
document_id: VRK-000
title: Verksted
version: 0.1.1
status: draft
authority: engineering-owner
prepared_at: 2026-12-10
approved_at: 2026-12-27
supersedes: 0.1.0
---

# Verksted

A product-independent framework for evidence-driven, agentic software engineering.

Verksted explores how humans and AI agents can collaborate across the software development lifecycle while preserving engineering judgment, comprehension, knowledge, evidence and accountability.

Their applicability, relationships and execution are determined by engineering intent, acquired knowledge, operating circumstances and established [governance](governance.md).

## Why Verksted?

AI-assisted engineering can accelerate implementation. Producing software faster, however, does not independently establish that the right problem was solved, the implementation is correct, or future participants can understand and maintain it.

Engineering decisions need more than successful execution or agreement. Their intent, assumptions, alternatives, authority and supporting evidence should remain understandable and open to independent evaluation.

Verksted seeks to improve engineering outcomes and delivery efficiency without sacrificing the knowledge necessary to maintain and evolve software.

## Foundational principles

| Principle | Purpose |
| --- | --- |
| [Knowledge](docs/principles/knowledge.md) | Preserve and evolve shared understanding, including provenance, uncertainty and differing perspectives. |
| [Authority](docs/principles/authority.md) | Establish direction and responsibility without establishing truth or prescribing independent judgment. |
| [Evidence](docs/principles/evidence.md) | Establish justified confidence, preserve supporting and contradictory observations, and recognize evidentiary limitations. |
| [Traceability](docs/principles/traceability.md) | Preserve consequential relationships among intent, decisions, implementation, verification and outcomes. |
| [Adaptability and Experimentation](docs/principles/adaptability.md) | Encourage discovery, evaluate alternatives and evolve engineering practices through evidence. |

The [North Star](docs/NORTH_STAR.md) defines the mission, vision and objectives of the framework.

## Engineering participants

Verksted defines complementary engineering roles. These are responsibilities, not specific models, products or mandatory job titles. They can be fulfilled by human or agent participants within applicable authority.

| Role | Focus | Guiding question |
| --- | --- | --- |
| [Counterweight](docs/roles/counterweight.md) | Discovery, requirements refinement, architectural foresight, prioritization and decision evaluation. | Is the proposed direction justified? |
| [Byggmester (Builder)](docs/roles/byggmester.md) | Technical judgment, implementation, verification and knowledge preservation. | How can the authorized outcome be achieved and demonstrated? |
| [Gransker (Reviewer)](docs/roles/gransker.md) | Independent investigation, verification and evaluation. | What conclusions does the available evidence justify? |

Participants may collaborate throughout the lifecycle. Independence does not require isolation or disagreement, and no participant is obligated to manufacture findings or alternatives.

## Governance and software development lifecycle

[Governance](docs/governance/governance.md) establishes expectations for authority, accountability, independent judgment, decision-making and the preservation of engineering integrity across human and agentic participation.

The [Software Development Lifecycle](docs/governance/SDLC.md) articulates engineering objectives, considerations, expected outcomes, outputs and potential deliverables.

Verksted recognizes that engineering activities may overlap, recur, progress independently or conclude without requiring subsequent activities. Their applicability and depth depend on originating intent, available knowledge, operating circumstances and established governance.

## How Verksted is intended to work

A broad objective may benefit from discovery and refinement before implementation. An authorized implementation should produce evidence that can be independently evaluated. Findings and conclusions inform decisions to proceed, reconsider, defer or stop. Subsequent experience may justify revisiting those decisions.

This is not a mandatory linear sequence or a requirement to invoke every role for every task. The depth of investigation, verification, communication and preservation should reflect the consequences and operating context.

Verksted is intended to support human-directed, human-supervised and autonomous workflows within established authority. Evidence remains necessary even when no human immediately consumes it. Artifacts inform decisions; applicable governance determines whether they constitute an approval stage.

## Knowledge that survives the work

Engineering knowledge should remain useful to participants who were not involved in its creation. Preserve consequential intent, decisions, alternatives, evidence and limitations, including ideas that were dismissed or deferred.

Affirming one approach does not establish that other approaches are invalid or immaterial. A decision may be revisited as knowledge, technology and circumstances change.

Preserving knowledge does not require indefinite retention of every artifact. Retention, archival and retrieval depth should be configurable, proportionate and consistent with applicable obligations. Limitations in accessible evidence must remain visible.

## Adoption and operating context

Verksted is intended to complement existing engineering environments rather than replace their tools, languages, workflows or governance.

Teams should be able to adopt responsibilities incrementally and adapt terminology, reporting, review cadence, retention and other policies to their context while preserving foundational integrity.

The repository currently provides versioned principles and role definitions. Practical distribution and invocation mechanisms, including host-level Agent Skills and on-demand retrieval, are subjects of investigation. There is no requirement to embed the entire Verksted repository in a product codebase, and no supported installation, runtime or hosted service is available yet.

## Project status

**Experimental — v0.1.0 draft.**

The documented baseline is approved for continued development and evaluation. Document approval does not establish operational effectiveness, implementation completeness or production readiness.

The foundational principles and initial participant charters are drafted. Governance, artifact contracts, practical adoption interfaces and independent framework evaluation remain under development.

The project will evaluate its own practices through bounded engineering trials and controlled comparisons. Useful discoveries, improved decision quality, independently supported outcomes, comprehension, maintainability and proportionate engineering cost are more meaningful than the number of agents, findings or lines of code produced.

Preliminary document evaluations and limited applied experience inform development, but do not establish operational effectiveness, production readiness or standards conformance.

## Explore the framework

- Explore the [Verksted Knowledge Base](https://zerograviti.atlassian.net/wiki/spaces/VK/overview) for introductory guidance, participant responsibilities, practical examples and adoption considerations.
- Read the [North Star](docs/NORTH_STAR.md).
- Explore the foundational principles and participant charters above.
- Review the repository's [issues](https://github.com/zerogravit1/verksted/issues) and [pull requests](https://github.com/zerogravit1/verksted/pulls) for ongoing work.

Constructive questions, alternative perspectives, reproducible observations and evidence of limitations are valuable contributions to the framework's development.
