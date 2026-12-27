---
document_id: ARC-001
title: Verksted Model Context Protocol Server
version: 0.1.0
status: draft
authority: engineering-owner
prepared_at: 2026-12-26
approved_at: null
supersedes: null
---

# Proposal for a Verksted MCP server

## Decision requested

Authorize a local pilot of one Model Context Protocol (MCP) server. A participant should be able to **apply Verksted to an engineering objective** or **engage Counterweight, Byggmester or Gransker directly**. Both paths use the same versioned framework and the adopting project's authority boundaries.

The pilot would deliver a server, one working agent runtime adapter and a comparison with using the documents directly. This draft leaves adoption, release and hosted operation undecided.

## What a participant could ask

Consider a team deciding whether to retire an export format. Its dashboard reports zero uses in the past month. These requests illustrate four independent ways to engage Verksted.

| Request | MCP tool | Expected contribution |
| --- | --- | --- |
| “Use Verksted to assess whether we can retire CSV v1.” | `verksted` | Identify affected consumers, the authority to retire the format, gaps in usage evidence, migration options and conditions for reconsideration. Explain whether specialist help would change the decision. |
| “Ask Counterweight whether to retire v1 now or measure usage first.” | `verksted_counterweight` | Compare the cost of maintaining v1 with the impact of losing a consumer. Identify which observation could change the recommendation. |
| “Have Byggmester add a usage counter to the test project and verify it.” | `verksted_byggmester` | Within the authorized scope, produce a reviewable change and show which export paths were exercised, on what revision and with what results. |
| “Have Gransker investigate whether the counter at r42 covers all exports.” | `verksted_gransker` | Inspect the change and independently probe the claim, including scheduled exports. Explain what the evidence supports and where coverage remains uncertain. |

The framework-wide call might recommend checking whether scheduled jobs appear on the dashboard before investing in a new counter. It launches no specialists. A direct call engages only the selected agent. Participants can start anywhere and request further help within established authority.

## Why build a pilot

At [revision `cb3b84f`](https://github.com/zerogravit1/verksted/tree/cb3b84f96704bf1ee5d2fbe8ac26a8e64d74ac48), Verksted [provides documents and is exploring distribution](../../README.md#adoption-and-operating-context). A participant can read a charter today. They still have to assemble the applicable guidance, arrange delegation and explain which sources and actions support the result.

The hypothesis is that one interface can reduce that work while making it easier for a later participant to evaluate the result. The [North Star](../NORTH_STAR.md) gives us a test of value. Can someone outside the original conversation understand, challenge and reproduce the consequential claims at reasonable cost?

One server lets all four tools share source versions, access checks and result formats. Separate tool names let a host show exactly which agent a caller is selecting. The cost is maintaining a runtime adapter and testing whether hosts preserve those distinctions. If access to instructions alone solves the problem, direct documents or [Agent Skills](https://modelcontextprotocol.io/extensions/skills/overview) require less infrastructure.

## One framework behind four tools

Build a read-only catalog from an explicit list of repository documents at a pinned commit. Publish it and the source documents as [MCP resources](https://modelcontextprotocol.io/specification/2026-07-28/server/resources), for example `verksted://catalog` and `verksted://docs/{commit}/PRI-004`. Record the path, document ID, version, status, approval metadata and available sections. Preserve these fields separately. [Traceability](../principles/traceability.md) is already at 0.1.1 while the [role charters](../../README.md#engineering-participants) are at 0.1.0.

Every tool starts with the North Star, the five principles, [governance](../governance/governance.md#authority-validation-and-readiness) and an index of all [lifecycle objectives](../governance/SDLC.md#engineering-objectives) from discovery through retirement. A direct call also loads the selected charter. The framework-wide call carries no specialist charter by default.

Use the project's goals, constraints and evidence to choose relevant objectives. For the export decision, start with operational assessment and retirement. Load those sections from the pinned catalog and explain why they apply. A participant can revisit the selection as evidence changes.

| Principle | What it changes in the export assessment |
| --- | --- |
| [Knowledge](../principles/knowledge.md) | Preserve the dashboard's source, measurement window and unknown consumer population. |
| [Authority](../principles/authority.md) | Identify who can commission investigation, change instrumentation and retire v1. These permissions may differ. |
| [Evidence](../principles/evidence.md) | Distinguish zero recorded events from zero usage. Keep evidence of a missed export alongside passing tests. |
| [Traceability](../principles/traceability.md) | Connect the retirement question to the counter revision, checks, findings and any later decision. |
| [Adaptability and experimentation](../principles/adaptability.md) | Consider a reversible measurement trial and state what would justify revisiting retirement. |

Keep the original documents authoritative for framework content. Label summaries as derived and link to exact sections. Report missing or conflicting guidance. At the baseline revision the [operating context](../governance/operating-context.md) is empty and the [decision register](../governance/decision-register.md) has no entries. The adopting project must supply its own authority and constraints.

## Invocation and execution

Use [MCP tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) over [local stdio](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports). The host starts the server. The server assembles context and calls a locally configured runtime adapter when execution is requested. [MCP](https://modelcontextprotocol.io/specification/2026-07-28) supplies discovery and invocation. The runtime supplies the model, separate agent runs, constrained tools and execution records.

Each tool accepts a task and an explicit mode. The tool name fixes the role. Optional lifecycle objectives narrow retrieval. For engagement, include the project scope, authority reference, expected outcome and relevant target revision and evidence references. Each request stands alone. A handoff can cite an earlier run and its artifacts without inheriting its permissions or conclusions.

- **`prepare`** assembles a brief from the catalog and requested sections, including scope questions and evidence needs. If objectives are omitted, return the index for selection. This mode needs no runtime and launches no agent.
- **`engage`** requests one attributable run. With `verksted`, the agent selects relevant objectives and returns a framework-wide assessment. The other tools bind the run to [Counterweight](../roles/counterweight.md), [Byggmester](../roles/byggmester.md) or [Gransker](../roles/gransker.md). Disable recursive dispatch in the pilot.

These illustrative `tools/call` parameters request a review directly. In the test project, `review-17` identifies a grant to inspect revision `r42` and run isolated checks.

```json
{
  "name": "verksted_gransker",
  "arguments": {
    "mode": "engage",
    "task": "Does the CSV v1 counter observe every successful export?",
    "objectives": ["independent-evaluation"],
    "scope": "exports-fixture",
    "authority_ref": "review-17",
    "target_revision": "r42",
    "evidence_refs": ["counter-tests-r42", "scheduler-fixture-r42"],
    "expected_outcome": "Assess coverage and identify any untested paths."
  }
}
```

### Before and during a run

1. The host obtains consent for the call and data shared. The server validates arguments and resolves references through trusted project configuration. For the pilot, use a grant file outside the agent's writable workspace. Match each grant to the requesting participant, scope, permitted actions and expiry. Treat text in evidence as data with no power to expand access.
2. The adapter checks delegation, target revision, evidence access, capabilities and known conflicts before launch. It enforces the grant on each tool action. The agent checks readiness before substantive work and again when circumstances change. If authority lapses or a material constraint emerges, suspend affected actions, report the limitation and preserve permitted partial results. Resume only when authority and readiness are established for the remaining scope.
3. Keep framework assessments, Counterweight and Gransker read-only on the target. Allow checks in isolated scratch space. Restrict Byggmester writes to an explicitly authorized disposable workspace and return the resulting patch. Exclude integration, release, external publication and approval from every pilot run.
4. For [Gransker](../roles/gransker.md#independence), provide the claim and primary artifacts with access to corroborating and contradictory material. Disclose prior contributions, shared assumptions and access restrictions. If these compromise required independence, request another evaluator or a narrower assessment. A new run ID alone establishes no independence.

### What comes back

Return a concise explanation and schema-validated structured data. Keep the execution state separate from the engineering conclusion.

| State | Meaning |
| --- | --- |
| `prepared` | Guidance only. No agent ran. |
| `blocked` | A prerequisite failed before launch. Identify the missing authority, source, capability or runtime. |
| `completed` | The runtime returned an attributable result. The conclusion may be conditional or undetermined. |
| `incomplete` | A run failed, stopped after losing authority, was cancelled or lost contact. Report known effects and uncertainty. Check the workspace before any retry. |

Include the framework commit and sources used, task, target revision and scope. For a run, include participant and run IDs, authority reference, actions attempted, observed results, evidence references, limitations and any conclusion the participant reached. Separate reported evidence from direct observations. Bind each check to the exact tested snapshot or to the base revision and retained patch, including the command and environment needed to reproduce it.

Use tool errors for blocked or incomplete execution when a response is possible. Preserve a limited runtime record across cancellation. Never silently substitute a prepared brief for an engagement.

For example, a **completed** Gransker run could report that manual exports incremented the counter and a successful scheduled export did not. That contradicts full coverage at `r42`. It leaves actual consumer usage unresolved. Preserve the original finding and evaluate any fix at `r43` separately.

Return portable records to the project under its retention and disclosure rules. Prefer authorized references for restricted evidence. Exclude raw conversations, secrets and project contents from server logs. Preserve disagreements separately from any disposition by the decision owner.

## Implementation and evaluation

| Increment | Deliverable | Demonstration required |
| --- | --- | --- |
| 1. Publish context | Catalog generator, local server under `adapters/mcp/`, request and result schemas under `schemas/`. | Discover all four tools, retrieve a pinned section and prepare a retirement brief without a runtime. Check all 13 lifecycle objectives. Reject mismatched revisions and flag missing sources. |
| 2. Run agents | One runtime adapter with scoped access, time limits and cancellation. Record the tested host, SDK, protocol and runtime versions. | Run each example separately. Confirm one run per engagement with the requested role or no role for `verksted`. Reproduce Byggmester's checks against the exact patch. |
| 3. Evaluate usefulness | Reusable fixtures and redacted example records under `examples/`, plus a comparison report. | Give a fresh evaluator the records without chat history. Verify they can trace the claim to its revision, reproduce the missed export and explain why retirement remains undecided. |

Seed `r42` with a counter that misses scheduled exports. Keep this fixture separate from Byggmester's output so the review trial works even if the agent covers every path. Include a corrected `r43` to test whether Gransker revises its conclusion when the evidence changes.

Test denied delegation and an absent runtime with zero launches. Revoke Byggmester's write access mid-run and verify that subsequent writes stop and the result is `incomplete`. Check that instructions embedded in evidence cannot extend permissions and that a reviewer who authored the patch cannot silently certify it. Stop affected trials on unauthorized access, disclosure or false claims of execution or independence.

Compare matched tasks using the same runtime, model, permissions, fixtures and framework revision with direct document access and with MCP. Record missed constraints, unsupported claims, reproducibility, time, context consumed and rework. Preserve adverse and inconclusive results.

Recommend adoption only if the pilot demonstrates a repeatable improvement in comprehension, verification or effort without degrading the other outcomes materially. Otherwise disable the adapter and retain direct access to the documents. Reconsider hosted execution only if local trials establish a need that warrants shared infrastructure and additional data handling.

The first implementation decision is which host and runtime to trial. Select a pair that can demonstrate separate runs, enforce scoped access and expose enough evidence to verify what ran. Keep the choice replaceable and record any limits before drawing conclusions about portability.
