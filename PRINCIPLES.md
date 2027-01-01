# Principles / 理念

These positions are a working statement of ideas the author is prepared to maintain and examine over time. They arise from practice; they are not six newly established scientific theories or a claim of universal superiority.

以下六条是值得长期坚持并接受检验的思想立场，个人原则、科研与工程方法、人机协作是三条交叉阅读线索，而不是三个并列的正本

## 1. Knowing — evidence before conclusions / 认识

**Begin with facts, seek verifiable evidence, and acknowledge what is not known.**

A source can be identified without assuming its claims are true. Authenticity, integrity, provenance, semantic correctness, and acceptance are distinct questions. A confident account, a successful tool call, and a verified claim must not be conflated.

事实先于叙述，证据先于结论，未知应当如实保留

- 证据应该允许他人在适用条件下检查，而不是要求先接受来源的权威
- 对比观察值、可复算结果与解释时应保留各自的边界，来源一致不等于结论必然正确
- 没有取得证据不能写成已证明某事不存在，证据本身也有观察范围与局限

Verification is always about a specified claim, method, and scope. It is not an automatic guarantee of truth.

## 2. Acting — contract before execution / 行动

**Capability does not create authorization; execution does not establish acceptance.**

A task begins with a clear understanding of its intended outcome, constraints and responsibility. Permission, implementation, persistence, delivery and acceptance are different events. A system should distinguish what happened from what was merely requested or intended.

契约先于执行，能力不产生授权，行动结果需要验收

- 行动应有明确目的、条件、权限与失败处理
- 能够执行不意味着应该执行，已经执行也不意味着产生了符合目标的结果
- 重要行动需要适当的可核验证据，恢复与重试不能借成功表象掩盖真实失败

Rules need practical means of enforcement, but no single enforcement mechanism is sufficient for every system.

## 3. Systems — independent but cooperative / 系统

**Cooperation does not require the surrender of independence.**

Boundaries should make responsibilities legible. Systems can share information, interfaces and evidence without inheriting one another's permissions, correctness or authority. Integration is meaningful when the relationship and the responsibilities it changes can be established.

保持独立，通过明确边界与可核验证据建立协作

- 模型是 Agent System 的一个组成部分，而不是整个系统
- 接口相通不等于状态、策略、执行权或验收权已经统一
- 协作中的不确定、部分成功与失败应当可以定位，关联关系不能自动继承背书

Independence does not mean isolation from feedback. It makes meaningful coordination and disagreement possible.

## 4. Evolving — correction is progress / 演化

**Preserve what happened, allow correction, and do not measure progress by change alone.**

The value of maintenance is a justified, current understanding of the system, not the production of changes. Records should make it possible to distinguish past observation from present interpretation. A correction can improve current knowledge without rewriting the event it corrects.

保存历史与真实失败，允许质疑和修正，不以变化量衡量进步

- 历史原件与当前认识应当分别承担责任
- 新证据可以改变结论，但不能伪造艰难过程中的原始记录
- 稳定不等于停滞，合理的不改动同样是维护结果

Context may disappear; the relevant engineering facts should remain recoverable to the extent that the necessary evidence can lawfully and practically be retained.

## 5. Stewarding knowledge — make understanding transferable / 知识

**Knowledge should be examinable, reusable and carried with its context.**

A publication, dataset, workflow or visual expression can support learning and research only within the bounds of what it contains and what is known about its source. Formats and identifiers aid discovery, not truth by themselves. Computational methods should respect the judgment of the disciplines they serve.

让知识可以积累、传播、复用和接受检验，尊重不同学科的判断权

- 软件、数据、论文主张、计算结果与学科解释是不同对象
- 可复现性需要保存足以说明或重复过程的材料，不能用格式完整代替实际再现
- 分析与可视化应尽可能保留输入覆盖、不确定性和结论的适用条件

Openness is compatible with the proper protection of confidential, personal and third-party material.

## 6. Humanity — responsibility remains human / 人

**Technology should support human understanding and agency; responsibility and final judgment cannot simply be delegated to a machine.**

Human–AI collaboration is valuable when it makes possibilities clearer, expands what people can accomplish, and preserves their ability to inspect, decide, intervene and learn. Delegation can be substantial without transferring ultimate authority over a person's decisions.

技术服务于人的理解与判断，责任和最终决定权不能让渡给机器

- AI 可以提供材料、提出方案和执行经授权的工作，但不代替人的立场
- 对高影响、不可逆或授权不明的行动，应由有权决定的人作出判断
- 机器的主动性应服务于人的目的，不取代人的知情、同意与选择

Human authority is not a claim that human judgment is infallible; it is the basis for accountable delegation and correction.

## Change / 修订

These statements are the current reference for Throughline. They may be challenged through reasoned comparisons, counterexamples and practice. Changes are considered under [MAINTENANCE.md](MAINTENANCE.md), with their reasons preserved instead of treating a transient observation as an automatic amendment.
