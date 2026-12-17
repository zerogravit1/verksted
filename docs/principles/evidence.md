---
document_id: PRI-003
title: Evidence
version: 0.1.0
status: draft
authority: engineering-owner
prepared_at: 2026-12-10
approved_at: 2026-12-17
supersedes: null
---

# Evidence

## Purpose

Evidence enables participants to establish justified confidence in engineering knowledge, claims, decisions and outcomes. It supports informed action without requiring certainty where certainty cannot reasonably be established.

Evidence should enable participants who were not involved in its acquisition to understand what it supports, challenge its interpretation and identify its limitations.

## Nature of Evidence

Evidence is information, observations or artifacts that have an identifiable relationship to a claim under consideration.

A claim may concern an objective, requirement, decision, engineering condition, implementation, verification result, operational outcome or participant understanding.

Evidence may originate from direct observation, investigation, experimentation, execution, measurement, consumer feedback, telemetry, documentation, historical records or reported observations.

Distinguish observations and source artifacts from interpretations, inferences, hypotheses, predictions and recommendations derived from them.

The existence of a document, test, metric, assertion or consensus does not independently establish the correctness of the claim it represents.

## Evidentiary Integrity

Preserve the relationship between a claim and its supporting and contradictory evidence. Identify the source, relevant revision or effective context, conditions of acquisition and material limitations where needed to evaluate applicability.

Distinguish directly inspected evidence from evidence reported by another participant. Recognize when evidence cannot be independently inspected, reproduced or corroborated.

Do not fabricate, selectively suppress, misrepresent or overstate evidence. Do not represent an anticipated outcome as an observed outcome, a proposed activity as a completed activity, or the existence of a verification artifact as proof of its execution.

Recognize that instruments, environments, samples, data transformations, shared assumptions and participant perspectives may introduce systematic limitations. Multiple observations derived from the same source or mistaken assumption do not necessarily constitute independent corroboration.

Preserve material contradictory, unfavorable and inconclusive evidence alongside favorable evidence. Correct material errors transparently, retaining relevant historical context in accordance with [Traceability](traceability.md).

## Evaluation of Evidence

Evaluate evidence in relation to the specific claim, applicable requirements, operating conditions and consequences.

Consider relevance, provenance, accuracy, applicability, completeness, representativeness, independence and reproducibility where material. Distinguish the significance of a potential consequence from confidence in the evidence supporting it.

Verification should examine whether the intended claim is actually evaluated, whether the relevant activity occurred under identifiable conditions and whether the expected outcome is justified. Passing verification does not independently establish comprehensive correctness or achievement of the originating objective.

Seek contradictory evidence and credible alternative explanations where warranted. Recognize when existing evidence is sufficient and when further investigation has diminishing value.

When evidence is insufficient, distinguish absence of evidence from evidence of absence or incorrectness. Conditional, provisional and undetermined conclusions are legitimate outcomes. Neither agreement nor objection should be manufactured to satisfy a role or facilitate progression.

## Evidence and Engineering Requirements

Distinguish evidence establishing an existing obligation from evidence suggesting that an obligation has been overlooked or should be introduced.

Discovery of an unidentified requirement or necessary engineering condition should have an identifiable evidentiary basis. An implementation without a discernible foundational requirement, authorized exploratory objective or justified engineering necessity warrants investigation of its intent, scope and traceability.

Not every implementation detail requires a separately documented requirement. Evaluate whether the consequential behavior or investment can be justified by established objectives, constraints, engineering necessity or authorized exploration.

A deficiency may be supported by a demonstrably necessary condition even when it was not explicitly documented. Explain the basis and applicability of the condition and distinguish the finding from authorization to introduce or change requirements.

## Evidence and Independent Judgment

Participants retain independent judgment concerning the meaning, sufficiency and limitations of evidence. Authority over engineering decisions does not establish authority over another participant's conclusions.

Independence is evaluated relative to the claim, previous contributions and methods of acquisition and interpretation. Separate participants, models, sessions or tools do not independently guarantee independence.

Use proportionate safeguards and independent corroboration where applicable constraints, uncertainty or consequences warrant them. Identify remaining limitations rather than represent insufficiently independent evidence as conclusive.

## Evidence and Alternative Disposition

Evaluate the evidence and reasoning supporting the affirmation, selection, rejection, deferral or discontinuation of consequential ideas, hypotheses and engineering alternatives.

Distinguish alternatives dismissed through demonstrated limitations from those dismissed based on assumptions, preferences, resource constraints, strategic priorities or incomplete understanding.

Do not represent the absence of investigation as evidence that an alternative is unsuitable.

Affirmation of an idea or selection of an alternative does not independently establish that other ideas or alternatives are invalid, immaterial or without potential value. Distinguish evidence supporting the suitability of an individual alternative from comparative evidence establishing its relative suitability.

Recognize that an evidentiary record limited to affirmed or selected ideas may constrain the ability of Gransker and other participants to independently evaluate decisions, identify overlooked opportunities and reconsider alternatives as knowledge and circumstances evolve.

Preserve material alternatives, including those dismissed or not pursued, their supporting and contradictory evidence, the rationale for their disposition and the limitations of their evaluation. Distinguish alternatives that were investigated from those that were not.

Identify circumstances or additional evidence that may warrant reconsideration.

Scale investigation and preservation to the potential value, uncertainty and consequences of dismissing an alternative. Do not require exhaustive investigation, equivalent evidentiary support or preservation of every exploratory idea.

## Evidence and Decisions

Evidence informs decisions without independently establishing decision authority.

Distinguish evidence of correctness, evidence of remaining risk, evaluation conclusions and authorization to proceed. An authorized decision may accept understood uncertainty or risk within applicable obligations; it does not mitigate, resolve or invalidate the underlying finding.

Communicate consequential limitations and tradeoffs to the participants exercising authority. Determine whether additional evidence is necessary or whether an informed decision can be made with available knowledge.

Do not require exhaustive investigation as a universal condition of progression. Preserve the basis for material decisions and conditions that warrant reconsideration.

## Evidence in Human and Autonomous Workflows

Produce and preserve consequential evidence and supporting artifacts whether engineering activities are human-directed, human-supervised or autonomously executed within established authority. The absence of immediate human consumption does not independently justify omitting material evidence.

Artifacts support comprehension, independent evaluation and informed decisions. Their production does not inherently establish a mandatory approval stage, authority to proceed or a successful evaluation. Applicable governance determines when evidence is evaluated, who or what may exercise authority and whether progression requires approval.

Where autonomous progression is authorized, preserve the evidence, applicable authority, consequential decisions, evaluation conclusions and limitations needed for subsequent participants to understand and evaluate the work. Do not infer permission to bypass independent evaluation or required approval from the absence of a human participant.

## Evidence Preservation and Communication

Preserve evidence proportionately to the significance, uncertainty, obligations and consequences of the claims it supports. Prefer recoverable references to authoritative artifacts over unnecessary duplication.

Where evidence may become inaccessible or change, preserve sufficient revision, context, integrity information or authorized snapshots to support later evaluation. Identify any limitations in access, retention or reproducibility.

Respect applicable privacy, confidentiality, security, intellectual property, retention and access constraints. Preserve meaning and provenance through appropriate redaction, aggregation or restricted references rather than disclosing protected information.

Adapt communication to participant comprehension needs without diminishing evidentiary integrity. A concise summary should retain discoverable relationships to material supporting evidence, uncertainty and limitations.

Evidence formats, collection methods, retention periods, required safeguards and reporting depth may vary with operating context. Their configuration must not authorize misrepresentation or manufacture certainty.

## Guiding Principle

Establish what the evidence justifies, preserve what it cannot establish and enable informed engineering decisions without manufacturing certainty.
