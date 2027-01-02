# Practice and comparison / 实践与对照研究

**Scope:** Initial comparative reading, established 2027-01-01. This is a synthesis of practice and external reference material, not an experimental result, external acceptance, or a claim of novelty.

比较的目的不是证明自身领先，而是理解共同问题、不同适用条件、可观察机制与依然未知的部分

## 1. Practice origins / 理念的实践来源

The following existing projects are independently maintained public practice sources. They are not a new set of fourteen theoretical findings, and this repository does not assign itself their research or acceptance authority.

| Practice source | Idea distilled from practice |
| --- | --- |
| [Welcome](https://github.com/lostlight530/welcome-to-github) | Knowledge and engineering facts should remain recoverable |
| [Zero Entropy Lab](https://github.com/lostlight530/zero-entropy-lab) | The integrity and evidence of action matter beyond an apparent outcome |
| [Axiom-0](https://github.com/lostlight530/Axiom-0) | Explicit contracts and measurable transitions constrain interpretation |
| [Reflective Continuum](https://github.com/lostlight530/reflective-continuum) | Evolution can be examined through recorded states and corrections |
| [Agent Foundations](https://github.com/lostlight530/agent-foundations) | Separate theoretical claims, implementation, and validation |
| [Auto Doc Engine](https://github.com/lostlight530/auto-doc-engine) | Generated artifacts should retain meaningful provenance |
| [Epistemic Pipeline](https://github.com/lostlight530/epistemic-pipeline) | Knowledge claims should permit verification, questioning, and correction |
| [Sci Render Kit](https://github.com/lostlight530/sci-render-kit) | Scientific expression should respect uncertainty and underlying evidence |
| [China Agentic Observatory](https://github.com/lostlight530/china-agentic-observatory) | Interpret technology in its changing institutional and industrial context |
| [Agentic Frontier Observatory](https://github.com/lostlight530/agentic-frontier-observatory) | Understand technological evolution longitudinally, not only through short-lived popularity |
| [Research Software Identity Audit](https://github.com/lostlight530/research-software-identity-audit) | Identity, archival availability, discovery and validation are different |
| [Life Science Ecosystem Lab](https://github.com/lostlight530/life-science-ecosystem-lab) | Computing supports, rather than replaces, domain-specific scientific judgment |
| [Assets Knowhere](https://github.com/lostlight530/assets-knowwhere) | Knowledge is a maintainable asset, not merely generated material |
| [Orbis Organizations](https://github.com/lostlight530/orbis-organizations) | Link independent observations only at the level supported by verifiable evidence |

These are interpretive readings of the public projects. Their own documentation and historical artifacts are responsible for any concrete claim about implementation or measured results.

Human–AI collaboration adds a further source of insight: the distinction between permission, execution, persistence, and acceptance; the person's right to decide; the need for enforcement to support written rules; and the precedence of currently authorized requirements over stale or unverified context. Only the general ideas are retained here.

## 2. Computer science and research / 计算机科学与科研对照

The classical research below precedes Throughline. The comparisons are conceptual, not claims that a principle is identical to a theorem or that a project implements an entire research framework.

| Position | External source | Actual relevance and boundary |
| --- | --- | --- |
| Knowing | [W3C Verifiable Credentials Data Model 2.0 (2025)](https://www.w3.org/TR/2025/REC-vc-data-model-2.0-20250515/) and [PROV-DM](https://www.w3.org/TR/prov-dm/) | A verifiable credential or provenance statement can be checked without thereby establishing the truth of every claim. Verification still depends on identity, policy and evidence. PROV describes provenance; it does not imply truth. |
| Acting | [Hoare, An Axiomatic Basis for Computer Programming (1969)](https://www.cs.ox.ac.uk/publications/publication8205-abstract.html) | Preconditions and postconditions separate obligations from behavior. Program correctness under stated assumptions is not the same as real-world permission or research acceptance. |
| Systems | [Parnas, On the Criteria To Be Used in Decomposing Systems into Modules (1972)](https://experts.mcmaster.ca/scholarly-works/2169027) and [Saltzer, Reed and Clark, End-to-End Arguments (1984)](https://web.mit.edu/saltzer/www/publications/endtoend/endtoend.pdf) | Information hiding and placement of functions help expose responsibility boundaries; system independence does not require a denial of integration or shared infrastructure. |
| Evolution | [Lamport, Time, Clocks, and the Ordering of Events in a Distributed System (1978)](https://lamport.azurewebsites.net/pubs/time-clocks.pdf) | Distributed ordering requires explicit treatment of event relationships. This informs the distinction between event and observation time; it does not prescribe an archival or correction policy by itself. |
| Knowledge stewardship | [FAIR Principles for Research Software (2022)](https://www.rd-alliance.org/groups/fair-research-software-fair4rs-wg/outputs/?output=94498), [ACM Artifact Review and Badging](https://www.acm.org/publications/policies/artifact-review-and-badging-current), [RO-Crate 1.3 (2026)](https://www.researchobject.org/ro-crate/blog/2026-06-23/announcing-ro-crate-1-3) | Discovery, accessible metadata, packaging and artifacts improve reuse; independent repetition, scientific correctness and acceptance remain separate questions. |
| Humanity | [Horvitz, Principles of Mixed-Initiative User Interfaces (1999)](https://www.microsoft.com/en-us/research/publication/principles-mixed-initiative-user-interfaces/) and [Guidelines for Human-AI Interaction (2019)](https://www.microsoft.com/en-us/research/publication/guidelines-for-human-ai-interaction/) | Mixed initiative and interaction design address the allocation of initiative, uncertainty and correction. These are relevant to human agency but do not by themselves establish a universal permission or ethical framework. |

A recent institutional reference is NIST's [Design Tenets for Agent Identity Management Systems (2026)](https://www.nist.gov/blogs/cybersecurity-insights/design-tenets-agent-identity-management-systems), which discusses delegated identity, authorization, revocation, evidence and human review. The tenets are presented as initial design considerations, not certification requirements or proof of Throughline's conformance.

## 3. Industry mechanisms and practices / 真实产业实践

Concrete mechanisms are useful comparators when their scope is not overstated. Documentation describes product behavior or intended contracts; operator accounts report particular deployments or methods; neither is independent evidence that every use is correct.

| Source | Mechanism and lesson | Evidence boundary |
| --- | --- | --- |
| [GitHub artifact-attestation verification](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/verify-attestations-offline) and [SLSA provenance 1.2](https://slsa.dev/spec/v1.2/provenance) | Inspect artifact identity and build provenance rather than inferring execution from a label. | Trust roots, identity and policy are still relevant; attestation does not prove scientific claims. |
| [Stripe idempotency](https://stripe.com/blog/idempotency) | A specified request key and idempotency contract can control retries; a retry is not necessarily another independent action. | Specific API semantics do not establish global exactly-once execution. |
| [Kubernetes controllers](https://kubernetes.io/docs/concepts/architecture/controller/) | Controllers compare desired and observed state; distinct responsibilities may coexist within one system. | Kubernetes has a control plane; this is not proof of universal decentralization. |
| [Uber Cadence](https://www.uber.com/us/en/blog/announcing-cadence/) | Durable workflow execution and replay make recovery and historical behavior important engineering concerns. | The operator's account applies to its described system and workload. |
| [Alibaba Cloud DataWorks data quality](https://www.alibabacloud.com/help/en/dataworks/user-guide/data-quality) | Configurable data-quality rules and downstream gating make validation an explicit workflow concern. | Product capability does not demonstrate that every deployment has configured or met a particular rule. |
| [AWS Step Functions callback integration](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html) | A workflow can pause for an external result or authorized decision rather than treating completion of intermediate work as final. | A supported callback pattern does not establish that a particular human reviewed a task. |
| [Spotify coding-agent feedback loops](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3) and [OpenAI harness engineering](https://openai.com/index/harness-engineering/) | Production-oriented agent tools benefit from externally inspectable tests, environments and feedback mechanisms, with human responsibility for goals. | First-party engineering accounts describe their own systems; they are not independent validation of other projects. |

## 4. Open questions / 持续问题

- What observations would require a revision to a principle rather than a clarification of its scope?
- When does a verification mechanism deserve reliance, and which assumptions must be independently checked?
- What trade-offs arise between autonomy, recoverability and human control?
- Which forms of documentation actually support meaningful reuse rather than merely appearance of completeness?

这些问题保持开放，不预设研究结论，不要求每个时间周期产生新论证

Future comparative notes may link directly to original research or publicly documented industry practice. New observations may challenge the principles, but the criteria for revision remain in [MAINTENANCE.md](MAINTENANCE.md).

## 5. Independent inquiries / 独立专题

- 2027-01-01 — [Preserving the Traceability of Understanding in Complex Collaboration](specials/2027-01-01-verifiable-multi-agent-collaboration.md) · [在复杂协作中保留认识的可追索性](specials/2027-01-01-verifiable-multi-agent-collaboration.zh.md) — Task topology, recovery, relational synthesis, evidence provenance and human judgment in complex multi-agent collaboration

- 2027-01-02 — [A document’s role is not its format](specials/2027-01-02-document-role-and-stewardship.md) · [文档的角色不同于文件格式](specials/2027-01-02-document-role-and-stewardship.zh.md) — Metadata type, activity role, navigation and historical preservation in public maintenance practice
