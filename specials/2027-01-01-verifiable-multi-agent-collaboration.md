# Preserving the Traceability of Understanding in Complex Collaboration

**From fourteen working branches to a bounded synthesis**

[简体中文](2027-01-01-verifiable-multi-agent-collaboration.zh.md) · [Principles](../PRINCIPLES.md) · [Comparative research](../RESEARCH.md)

2027-01-01 | Independent inquiry

> Completing a task is not what makes us certain that we understand a system. Being able to retrace how an understanding was formed allows us to recognize which parts deserve to be retained and which need correction.

## I. Not fourteen agents writing fourteen reports

On the last day of 2026, a read-only task was entrusted to a multi-agent system: to understand a collection of fourteen public software and research projects.

These were not fourteen questions with predetermined answers, a contest to read the most code, or an attempt to portray the projects as one integrated platform. The difficulty was to preserve both local facts and the relationships that constitute the whole.

One project might implement a state machine; another might investigate observable semantic evolution; a third might maintain research software identity and dissemination records. They might share concepts, cite documents, exchange artifacts, or observe one another. These relationships have very different meanings in engineering and research.

If we merely ask agents to summarize each repository, a system can produce fourteen apparently comprehensive accounts. Fourteen locally accurate descriptions can still form a globally inaccurate architectural picture.

Delegating work to multiple agents does not eliminate complexity. It changes where complexity resides: local exploration and judgment are distributed among branches, while recombining what they have learned becomes a new central problem.

### Act I: The task takes shape

Before execution, the person specified the research objects, purpose, read-only boundary, and delivery requirements. Five actual tasks were established from those requirements:

1. Establish read-only access and public availability of the research objects.
2. Collect the structure and metadata of each object.
3. Read core source code and research contracts in depth.
4. Cross-check relationships and evidentiary boundaries.
5. Deliver individual and overall reports.

The five tasks and the fourteen working branches represent different decompositions.

The former follows the process of inquiry: which stages must an overall investigation pass through? The latter follows the objects of inquiry: which local investigations can proceed separately?

Conflating the two makes it easy to mistake completion of fourteen branches for completion of all five stages, especially the fourth, which requires evidence across objects.

### Act II: Waiting and convergence

The original event streams preserve a process more detailed than the final task panel. The following anonymized retrospective uses the interval between creation of the first task and the final completion marker in the task ledger.

| Stage | Relative time | Observed event |
| --- | ---: | --- |
| Task establishment | 00:00 | First task enters the ledger |
| Delegation | 01:32 | The coordinator submits fourteen working branches in one call |
| First group starts | Around 01:33 | Initial events for eight working sessions |
| Second group starts | Around 22:52–23:36 | Initial events for the other six sessions |
| Delegation returns | Around 36:12 | One delegation call returns fourteen completed results |
| Cross-checking and synthesis | 36:12–38:46 | The coordinator searches, reads, and checks further before closing the task ledger |

These times describe recorded events, not pure model-generation time. They do not imply that each session continuously occupied a separate computing resource.

```text
Research question ────── Overall relational judgment and report
        │                                  ▲
        ▼                                  │
   Coordinator ── One delegation ──┐   Convergence and review
                                   │        ▲
                           ┌───────┴─────┐  │
                           │ First 8     │──┤
                           │ Following 6 │──┘
                           └─────────────┘
                           Local investigation
```

This figure depicts the task topology identifiable from the records. It does not equate overlapping session lifetimes with concurrent model requests or resource utilization.

All fourteen branches returned reports. Yet the coordinator did not immediately close the task when the delegation returned. The original records include twelve subsequent file-reading calls, further commands, and transitions in task state. The final report shows that cross-object relationships remained an important part of the inquiry.

A run may contain many model interactions. For the person directing it, the more meaningful unit is often a task handoff with an input, a responsibility, an output, and a specified scope.

## II. Return each number to the thing it describes

### A cross-section of the records

| Object | Count |
| --- | ---: |
| Original session event streams | 15 |
| Original events in the full retained archive | 10,149 |
| Matched pairs of tool calls and results across the archive | 2,023 |
| Matched pairs in the task-ledger time window | 1,824 |
| Working branches / coordinator in that window | 1,771 / 53 |
| Command results in that window | 1,588 |
| Working branches / coordinator | 1,564 / 24 |
| Reports delivered from working branches | 14 |

The full archive includes preparation and subsequent delivery work. The task-ledger time window is a distinct, recomputable definition. The call creating the first task appeared a few milliseconds before its formal creation in the ledger; including that call in the designated session excerpt adds one coordinator call, yielding 1,825 pairs instead of 1,824. This difference follows from the counting boundary, not from an added historical event.

Call identifiers in the original records matched result identifiers one-to-one. This establishes a correspondence between invocations and receipts in the retained scope; it establishes neither that each call contributed meaningful research nor that the archive captured every possible real-world state.

### Different states behind a delivery marker

| Command exit status | Count |
| --- | ---: |
| 0 | 1,449 |
| 1 | 121 |
| 2 | 6 |
| 127 | 12 |
| Total | 1,588 |

All 139 nonzero exits occurred within the working branches, and every one of the fourteen branches had at least one such exit. The coordinator's 24 commands exited with zero. The delegation return nevertheless marked all fourteen branches completed with an exit status of zero, and no outer tool-result error flag was recorded within the task window.

It is therefore possible to say both that no outer tool error was flagged in the task and that every branch encountered nonzero command results. The statements describe different layers.

A nonzero exit does not always denote an error: a search with no matching item, an object unavailable through a particular access path, a parsing failure, and a command that cannot be resolved must be interpreted according to their actual semantics. Treating them as failed tasks or directly as an evaluation of a platform would be inappropriate.

In a complex system, **local execution can fail, local inquiry can recover, and the overall task can finish, but evidence must establish the relationships between those states**. A successful aggregate return does not rewrite the entire history underneath it as success.

If the only final record is a green completion marker, the recovery process, unresolved uncertainties, and discarded interpretations all disappear. The system may remain usable while we lose the opportunity to understand it.

## III. One actual micro-case: What recovered?

One working branch initially tried to obtain the object tree of a project recursively through a REST interface. The records contain several 404 responses from attempts along that route, while other reads concerning the same project were available.

At that point, the most hazardous inference was not "the read failed." It was "the target tree does not exist" or "the project does not contain these files."

The branch then adopted a different route, reading tree nodes and entries through GraphQL. Recorded attempts along the new route include failures followed by successful responses. The final report explicitly describes the unavailability of the recursive REST route and traversal through the alternative method.

```text
Local inquiry: enumerate the object tree of a fixed revision
                           │
                 Original read route → 404
                           │
                           ├─ Invalid inference: object absent
                           ├─ Invalid inference: all reads succeeded
                           │
                           └─ Distinguish object from access route
                                         │
                              Alternative traversal
                                         │
                     Retain the old anomaly and new route in the report
```

The interesting question is not which API is better, but what recovery is meant to recover.

If the objective is a zero exit status, any unrelated command that succeeds would suffice. If the objective is an evidence-supported understanding, a new retrieval route must return to the original fixed object and coverage requirement, rather than merely restore a success signal.

The final report distinguishes the tree coverage obtained by an alternative route from the truncation status of the REST interface itself. It does not invent a successful response for the unavailable route. This is a concrete boundary of evidence.

A related phenomenon involved searches returning zero results or indicating incomplete coverage. The final report did not infer from those outcomes that a cross-repository reference did not exist. **A negative result for one query is not a negative conclusion about the entire inquiry space.**

Ideally, an evidence system would give the access path, the object of inquiry, and the obtained observation distinct identities. Otherwise a failure at an entry point can easily be mistaken for a fact about the object itself.

Useful recovery should preserve why the method changed rather than only the final value. That makes it possible to understand, on a later occasion, when to adopt another route and when to stop and retain uncertainty.

## IV. From individual reports to the whole: Complexity lies in relationships, not just quantity

The individual reports described responsibilities and representative capabilities for fourteen objects. The final integrated report identified a structure with directions and types of relationships.

That structure deserves more attention than fourteen isolated functional descriptions, because it exposes an epistemic error to which natural-language synthesis is particularly vulnerable: collapsing relationships with different meanings into one vague notion of association.

| Relationship involved | Abstract example from the report | What does not follow |
| --- | --- | --- |
| Conceptual complementarity | Research on contracts and state transitions and research on evolving semantic state refer to related ideas | An integrated runtime |
| Artifact handoff | Three research software components address artifact lineage, claim verification, and scientific expression and communication records | A shared runtime or jointly established scientific validity |
| Runtime reading | The presentation surfaces of two observatories read each other's public state | Mutual authentication of their conclusions |
| Research sampling | An independent identity study observes a fixed collection of projects | The observing system itself becomes one of those samples |
| Historical citation | A later project cites engineering records from an earlier project | A shared code ancestor or inheritance of original bytes |
| Periodic snapshot | Several projects publish fixed evidence snapshots at year-end | Closure of the calendar month, week, or year, or scientific acceptance |

```text
       Conceptual complementarity ───┐
 Independent system A                Independent system B
         │                                  │
         └─ Artifact handoff → independent processing

 Observatory C ── reads public object ──→ Observatory D
 Observatory D ── reads public object ──→ Observatory C

 Research control surface ── observes ──→ Fixed sample set
 Later project ── cites ──→ Historical engineering record
```

The arrows do not all mean dependency. Relationships with quite different semantics can occur within the same collection.

A bounded analogy from distributed computing is useful here. [MapReduce](https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/) assigns decomposable processing to different working units and combines results through a defined reduction.

Reading fourteen repositories resembles the decomposable part. Understanding relationships among repositories resembles a reduction that must establish connections between results. But unlike classical data processing, this reduction has no known deterministic operator: reading different documents, interpreting natural language, judging evidentiary meaning, and correcting cross-object interpretations all involve open semantic judgment.

Concatenating fourteen reports is therefore not sufficient to establish the correctness of the reduction, nor does adding agents necessarily improve relational judgment.

A more specific conceptual representation of a claim could be:

```text
Claim =
   Particular object and revision
   + Type of relationship
   + Material supporting the relationship
   + Conditions and remaining unverified aspects
```

A claim that two projects are integrated at runtime needs evidence of actual runtime interaction, not merely their shared terminology. A claim that a later project inherits earlier work must distinguish historical citation, design continuity, code inheritance, and data inheritance.

This is not a mandatory file format for every inquiry. It is a reminder that a synthesis must not conceal the conditions under which a relationship holds.

## V. What must the coordinator actually understand?

From the task topology, the coordinator receives fourteen local understandings, not fourteen independent evidence validations.

Workers in the same environment may have different contexts and local actions while sharing data sources, retrieval routes, model limitations, and interpretations of the task. If one report cites another, the same source may undergo several repeated projections.

We need to distinguish three meanings of independence:

- Object independence: each project has its own research boundary, revisions, and publication identity.
- Execution independence: different working branches can conduct separate local inquiries.
- Epistemic independence: separate validation processes assess the same claim using sufficiently independent evidence or methods.

The first two do not guarantee the third. The materials establish the first two kinds of separation but not fourteen independent reproductions.

More importantly, a coordinator need not repeat every read from every branch. Its work is to identify which conclusions require cross-object checks, which branches speak only within their local scope, which materials are repeated projections, and when uncertainty should remain.

Recent academic work raises relevant questions. [Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657) separates system design, inter-agent alignment, and verification and termination concerns. [Towards a Science of Scaling Agent Systems](https://arxiv.org/abs/2512.08296) investigates relationships among task properties, coordination topology, and overhead.

These works are not performance baselines for the present case and do not evaluate this run. They offer a useful question: the decomposability of a task and the correctness of its recomposition are distinct problems.

For a claim that depends heavily on cross-object relationships, reducing the context burden on each agent may simply move the difficulty to the handoff.

## VI. Originals, copies, summaries, and changing scope

Following task completion, further work concerned custody and redacted delivery of the recorded process.

The retained material includes original session records, original and redacted derivative packages delivered by the executor, individual reports and an overall report, and materials supplied before the investigation defining the task and constraints. These entities cannot substitute for one another.

For this retrospective, the original combined archive was obtained again. Its original and redacted packages passed checksum-manifest checks for 194 and 195 entries respectively. These numbers refer to different file sets; an additional entry does not itself establish more original evidence.

There is a noteworthy case in the coordinating session. An earlier retained snapshot contains 1,232 records, while the final original session extends to 1,312 records. Recomputing the digest of the corresponding prefix matches the earlier snapshot. A separately designated task excerpt likewise matches the corresponding original content.

There is no reason to force these snapshots to be the same file, or to add later delivery records to an earlier cutoff. They describe different times, scopes, and stages of custody.

```text
Original session sequence
     ├── Earlier snapshot
     ├── Designated task scope
     └── Retained version extending through delivery
                       │
             Extract, organize, redact
                       │
             Derivative records and reports
```

[W3C PROV-DM](https://www.w3.org/TR/prov-dm/) treats entities, activities, agents, and derivation separately. That distinction helps explain why one run requires multiple evidence identities and why related provenance does not establish information equivalence.

A checksum verifies byte integrity under a given verification definition. It cannot validate the correctness of a natural-language claim. Recording an operation also does not establish that nothing occurred outside the recording scope.

Research openness and verifiability have distinct levels. [ACM's artifact evaluation practice](https://sigsim.acm.org/conf/pads/2026/blog/artifact-evaluation/) treats availability, artifact evaluation, and validation of results as distinct activities. This inquiry publishes necessary anonymized facts and reflections. Private source materials are not publicly available, so a reader cannot fully replay the run from the article, and the archive checks must not be described as independent scientific reproduction.

That is not a rejection of open research. It is a way of matching the public claims to the evidence that can actually be provided.

## VII. Test our judgments against counterexamples

| Observation | Easy but unwarranted inference | What to ask instead |
| --- | --- | --- |
| Fourteen branches completed | Fourteen independent scientific validations | Were the same claims checked using independent methods and evidence? |
| 1,824 call/result pairs | 1,824 complete investigations | What operation and result does each pair describe? |
| No outer tool-result error flag | Every underlying action succeeded | What were the process exits, object contents, and actual effects? |
| 15,054 file paths | Every file body was understood | What were the respective scopes of path coverage, reading, and semantic analysis? |
| A query returned 404 | The object does not exist | Were the entry point, object, and revision correct? Is another route available? |
| All manifest checks match | Every natural-language claim is correct | What was checked, what was derived, and what evidence tests the claim? |
| Fixed year-end publication records | The natural period has closed | What are the cutoff, periodic contract, and acceptance state? |

The original overall report enumerates 17,250 tree entries and 15,054 file-object paths, recording fixed revision identity for each project. It explicitly describes selective deep reading, not line-by-line reading of every object's body; it did not run tests, builds, or research workflows, nor conduct in-depth live validation of external scientific platforms.

The traceability of this run therefore cannot be substituted for acceptance of all the technical claims made by the fourteen projects.

The purpose of this counterexample table is prospective as well as retrospective: when designing the next system, we can identify a state that is being improperly promoted into another kind of claim, rather than merely explaining why that happened afterward.

## VIII. The human role is not just pressing Accept at the end

In a complex agent system, people can delegate extensive execution and even allow the system to explore new methods independently. What must remain is the decision about purpose and boundaries, and the judgment about when an understanding is adequately established.

In this case, the task and constraints supplied in advance by the person are distinct from the retrieval mechanisms used by the workers. Capability, policy, and authorization can be distributed across different layers. A mechanism that offers an action does not confer permission to perform it; materials documenting an enforcement mechanism do not prove it took effect at every moment.

[NIST's initial design tenets for agent identity management systems](https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems) discuss distinct identity, delegated authority, and architectural enforcement. They resonate with the implications of this case without establishing that the run conforms to any standard.

Human judgment is not beyond challenge either. One of the person's important roles is to allow the system to present contrary evidence and enable correction of an earlier decision without concealing history.

This is why long-term human–AI collaboration is better understood as an ongoing activity of inquiry than as a person continually issuing commands and a machine continually returning answers.

## Closing: Four questions that matter for the future

1. **Quality of decomposition:** How do we distinguish local facts that can be explored in parallel from relationships requiring cross-object judgment?
2. **Loss of understanding:** During handoff, compression, redaction, and summarization, what information can be discarded and what is necessary for a conclusion to hold?
3. **Quality of recovery:** When a system regains a success state, can it establish that the original research objective was preserved rather than substituting a different object or scope?
4. **Granularity of acceptance:** In long-running multi-agent work, how can a person or an independent verification process relocate and examine a particular claim without repeating the entire task?

These are not answers established by this run. They are questions arising naturally from actual practice.

In 2027, models, tools, scheduling, and context-handling capabilities will continue to evolve. Preserving the ability to understand facts in complex collaboration may be more durable than any individual capability improvement.

**The maturity of a system is not merely a matter of how many workers it has. It is whether, every time local facts become an overall understanding, we can still find the path that led there.**
