# A document's role is not its format

2027-01-02 · Comparative reflection

[中文](2027-01-02-document-role-and-stewardship.zh.md) · [Research index](../RESEARCH.md)

A document can help a person find evidence without becoming evidence of the event being studied. The distinction seems obvious until a directory is both a human reading surface and a machine's input collection.

## An observed engineering case

Two independently maintained public projects corrected this boundary on 2 January: [case A](https://github.com/lostlight530/welcome-to-github/pull/1347) and [case B](https://github.com/lostlight530/zero-entropy-lab/pull/1223). Both added a navigation document while changing the selection rule of their input-processing implementation. The published regression cases distinguish ordinary inputs from navigation and contract documents and preserve an externally named snapshot. They also check that input bytes survive archival and that running archival again does not create a duplicate.

The relevant change is not that Markdown became safer. Within the same format, these documents have different purposes. The two public pull requests were merged, and their respective [workflow run A](https://github.com/lostlight530/welcome-to-github/actions/runs/53277836563) and [workflow run B](https://github.com/lostlight530/zero-entropy-lab/actions/runs/53277837446) completed successfully. The source diff and regression cases support a bounded observation about selection and preservation; they do not demonstrate that every historical item or every subsequent execution was correct.

## What metadata and provenance teach us

[Dublin Core Metadata Terms (2020)](https://www.dublincore.org/specifications/dublin-core/dcmi-terms/2020-01-20/) distinguishes the kind of resource from its file format or medium. [W3C PROV-DM (2013), Role](https://www.w3.org/TR/prov-dm/#term-role) treats role as the function an entity or agent has in an activity. These are related but not interchangeable distinctions: a text resource has a type and representation, while its role in a particular activity determines whether it is an input, a guide, or a retained output.

| Question | Illustrative answer |
| --- | --- |
| What is the representation? | Markdown text |
| What is the role in this activity? | An input, a navigation guide, a contract, or an archived record |
| What must survive maintenance? | The relevant historical content and its identity |
| What may evolve? | Current navigation and interpretation, according to the role of the document |

The public implementations illustrate the distinction; neither claims Dublin Core or PROV conformance.

## A stewardship consequence

Preservation and current accessibility are complementary. Leaving an archived record untouched is valuable, but not sufficient if a reader cannot locate it or understand its relation to current material. Equally, improving navigation should not turn that navigation into an extra observation or retroactively alter the archived content.

A narrow selection rule can be appropriate for a known collection. In a heterogeneous or externally populated collection, a role may instead need to be expressed explicitly through metadata and checked against the intended activity. A filename or extension alone cannot universally decide that role. The appropriate level of formality depends on the collection, and indiscriminate rules can reject legitimate material as easily as permissive rules can admit irrelevant material.

This is a concrete example of maintaining knowledge by clarifying boundaries rather than maximizing change. It refines the practical interpretation of the existing [knowledge stewardship principle](../PRINCIPLES.md), without revising the principle itself.
