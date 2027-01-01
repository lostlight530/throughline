# From Task Completion to Verifiable Understanding

Division of work, evidence, and responsibility in complex multi-agent systems

[简体中文](2027-01-01-verifiable-multi-agent-collaboration.zh.md) · [Principles](../PRINCIPLES.md) · [Comparative research](../RESEARCH.md)

2027-01-01 | Independent inquiry

## 1. A practical question

When multiple agents collaborate on complex work, what can we actually establish?

Receiving a task, allocating work, reading materials, invoking tools, organizing results, and delivering a report may each produce a signal of success. Yet these signals do not describe the same fact.

Task completion is a state of execution. Establishing knowledge requires evidence. A system cannot erase the distinction merely by reporting success.

## 2. Material from practice

On 31 December 2026, one coordinating agent and fourteen working agents completed a read-only analysis task concerning fourteen independent software and research repositories. The recorded main task states spanned approximately 39 minutes (from task initiation to the final completion marker, excluding preparation and subsequent packaging).

| Scope of records | Verified aggregate |
| --- | ---: |
| Original session event streams | 15 |
| Retained original event records | 10,149 |
| Paired tool calls and results in the full retained archive | 2,023 pairs |
| Paired tool calls and results within the task scope | 1,824 pairs |
| Recorded command execution results within that scope | 1,588 |
| Nonzero command exit statuses | 139 |
| Outer tool-result error flags within the task scope | 0 |
| Repository-specific analysis reports | 14 |

The original event streams include preparation and subsequent delivery; the entire archive is not a measure of task duration or activity. Nonzero exit statuses do not represent 139 failed tasks. Expected search outcomes, boundary checks, and retries may also produce them.

The fourteen reports examined fixed repository revisions, covering 15,054 file-object paths, metadata, and selected source code and research documentation. Complete tree coverage and complete reading of file bodies are different evidentiary scopes. The task did not involve comprehensive test execution or a line-by-line reading of every file body, and the reports do not constitute fourteen independent scientific validations.

Checksum manifests for the retained original and redacted copies passed 194 and 195 byte-integrity checks respectively. An earlier snapshot of the coordinating session and a separately designated task excerpt also matched the corresponding ranges of the final original record. The same process can therefore yield evidence objects with different time and scope boundaries; a shared filename does not make them identical.

This inquiry publishes aggregate facts and reflections arising from them. Original records and environment configurations remain private. Independent public reproduction of the observed run is not established here.

## 3. Completion is not a single state

| Layer | Question answered |
| --- | --- |
| Tool return | Did the invocation produce a result? |
| Execution outcome | What state did the underlying operation reach? |
| Task state | Was the agreed work completed? |
| Knowledge and verification | What evidence supports the particular conclusion? |
| Human acceptance | Does the result satisfy the intended purpose and authorization? |

The recorded task had zero outer tool-result error flags, yet 139 underlying command results had nonzero exit statuses. This does not prevent eventual task delivery, nor does delivery retrospectively demonstrate that every intermediate operation succeeded.

Actual verification is needed to connect these layers; one success state does not confer another.

In computer science, [Hoare's axiomatic approach to programming](https://www.cs.ox.ac.uk/publications/publication8205-abstract.html) distinguishes preconditions, program behavior, and postconditions. It prompts us to specify the conditions against which success is judged, without equating program correctness with real-world authorization or research acceptance.

## 4. Division of work is not independent validation

Multi-agent collaboration can support task decomposition, parallel exploration, specialized work, and the organization of results. Multiple reports generated from a shared environment, shared material, and shared coordination process may nevertheless have common blind spots.

A coordinator can reconcile the individual reports with the overall task contract. The presence of multiple workers alone does not elevate their conclusions to independently reproduced findings.

The more important question is the allocation of responsibility: who defines the question, obtains evidence, performs an operation, judges the result, and has authority to accept or reject a conclusion?

Parallelism changes the temporal organization of work but need not change the sources of knowledge or the allocation of responsibility. [Lamport's work on event ordering in distributed systems](https://lamport.azurewebsites.net/pubs/time-clocks.pdf) also reminds us that overlapping time intervals alone do not establish causal ordering; the relationships between activities require their own evidence.

A practical engineering comparator is the callback and waiting pattern in workflows, such as [AWS Step Functions callback integration](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html). A coordinating workflow can wait for an external result, but resuming a workflow does not itself establish the validity of the external judgment.

## 5. Records do not automatically become truth

Original records, redacted copies, and summary reports serve different epistemic purposes.

An original preserves the recorded process. A redacted derivative preserves shareable expression while protecting boundaries. A summary needs an account of how material was selected and interpreted. Neither derivative replaces the evidentiary identity of the original.

[W3C PROV-DM](https://www.w3.org/TR/prov-dm/) models entities, activities, agents, and derivation relationships separately. It helps explain why one task can produce distinct evidence objects and why a derivation relationship does not automatically establish the truth of their contents.

Similarly, [ACM Artifact Review and Badging](https://www.acm.org/publications/policies/artifact-review-and-badging-current) distinguishes availability, evaluation of artifacts, and validation of results. The integrity of materials does not substitute for actually examining the claim.

Evidence can be retained, inspected, and reinterpreted, but a well-organized report does not automatically turn it into established knowledge.

## 6. Decisions that remain human

A complex system can read, analyze, coordinate, and deliver. The person's role is not to perform all these operations instead, but to define the purpose and boundaries and judge when there are adequate grounds to accept the result.

The purpose and read-only boundary of this task came from requirements supplied by the person in advance. The retained material also documents written rules and enforcement mechanisms in the environment. Configuration recorded at delivery cannot simply be projected backward onto every moment of execution.

Mechanism provides capability, policy describes how it is to be used, and authority determines who may authorize it. These functions may belong to different system layers without replacing one another. Written rules and practical enforcement should support one another, but the existence of an enforcement mechanism is not evidence that it was effective in a particular run.

Human–AI collaboration is valuable because it expands what people can accomplish and understand while preserving the space to question, correct, and refuse.

[Horvitz's work on mixed-initiative interaction](https://www.microsoft.com/en-us/research/publication/principles-mixed-initiative-user-interfaces/) offers a complementary perspective: the allocation of initiative between people and systems is itself a design question, rather than a choice between total automation and total manual control.

## 7. Looking forward

As agents move from individual invocations toward long-running work, complex tool chains, and collaboration across participants, their capabilities will continue to evolve. The enduring research question is not how many tools a system can call, but whether we can establish what it did, what evidence it relied on, under what authorization it acted, and the conditions under which its conclusions hold.

The practice does not establish a new universal theory. It further illuminates lasting principles: facts precede conclusions, cooperation depends on explicit boundaries, failures and corrections deserve preservation, and neither knowledge nor responsibility can be replaced by a completion flag.

A complex AI system can complete a task. Evidence and considered human judgment are what enable us to understand what it actually accomplished.
