# Codex for Open Source 申请就绪包

> 目标：把本仓库（`dsh-hooks`）包装成一份能通过 Codex for OSS 审核的申请材料。
> 审核方实际看四件事：① 公开仓库且你是核心维护者 ② 项目真实有用 ③ 有社区影响力 ④ 说清楚 API 额度怎么用。
> 所有影响力数字均按 2026-12-16 实际核验结果填写；提交前若数据变化，请同步更新第 4、8 节。
>
> 官方入口：https://openai.com/zh-Hans-CN/form/codex-for-oss/
> 项目说明：https://developers.openai.com/codex/codex-for-oss

---

## 0. 申请前硬门槛自检（先过这关再填表）

- [ ] 仓库是**公开**的，且在你本人控制的 GitHub 账号下（组织账号需能证明你是核心成员）
- [ ] 你的账号在这个仓库有真实 commit / PR / review 记录
- [ ] 有可查的用户信号：star、fork、被 npm 依赖、外部 issue / discussion、被其他项目引用
- [ ] 项目不是玩具：有 docs、tests、changelog、citation、真实设计取舍（本仓库已具备）
- [ ] 能说清楚 API 额度的具体用途（见第 5 节）

> **身份一致性（已处理）**：`package.json`、`CITATION.cff`、`README.md`、`LOCAL-DEPLOY.md`、
> `llms.txt` 与 `docs/` 的 author / repository / 链接已统一到 GitHub 账号 `rzj5`（冉志坚）：
> `https://github.com/rzj5/dsh-hooks`。提交前确认该公开仓库确实存在、你有真实 commit 记录，
> 并已把代码 push 上去——本地改字段不等于线上仓库已就绪。

---

## 1. 一句话定位（英文可直接贴进表单）

**dsh-hooks is a zero-dependency, programmable hook layer for AI agent runtimes: seven lifecycle events,
YAML-driven rules, delayed turn/time triggers, a pre-execute tool-call guard, and a refusal-folding stream
filter. It lets agent maintainers add guardrails, executable contracts and observability without forking
the host runtime.**

中文：给 AI Agent 运行时装一层可编程护栏——七个生命周期事件、YAML 规则、延迟触发、
工具派发前硬闸、拒答折叠流过滤器。维护者不用改宿主源码就能加约束与可观测性。

---

## 2. 解决什么问题（Why it matters）

Agent 框架越来越多（Claude Code / Cursor / OpenAI Agents SDK / 各家自研），但护栏、可观测性、
行为约束每个框架各写一套、散落在宿主源码里：

- 提示注入 / 越权工具调用的防御难以复用，每个 agent 重新造轮子；
- 维护者想加一条「这条命令不许联网」，得去改宿主；
- 模型拒答后历史被污染，后续每轮都被带偏，没人系统处理。

dsh-hooks 把这个横切关注点抽成独立库：事件模型 + 声明式规则 + 执行边界硬闸，
并给出形式化定义（`docs/ARCHITECTURE.md`）、威胁模型（`docs/THREAT-MODEL.md`）与学术引用。

可复核的实测证据（都在仓库里，不是宣传语）：

| 证据 | 数据 / 位置 |
|---|---|
| 拒答判定族 | 73 条语义真值集，P 0.875 / R 1.000 / F1 0.933（`CHANGELOG.md` §0.4.0，`test/probes/ab-eval.mjs`） |
| 执行硬闸 | 越界命令派发前 deny；路径穿越绕过已修并有回归（`CHANGELOG.md` §0.5.0） |
| 事件覆盖 | 七事件全覆盖，`stats.byEvent` 可观测 |
| 工程质量 | 零依赖、Node>=20、`npm test` 全绿、CITATION.cff、GitHub Pages |

---

## 3. 为什么对生态重要（写进申请的核心论据）

1. **跨宿主复用**：事件名是本库规范名，接新宿主只需一张映射表 + 两行桥接代码，不绑定任何产品。
2. **声明式护栏**：YAML 规则 + `contract` 能力令牌，把「策略」和「执行」分离，对齐 OPA / CaMeL / NeMo Guardrails 的思路。
3. **真实安全闭环**：不是只做观测——`tools/pre-execute` 上唯一硬闸能在命令派发前拒绝，配威胁模型与穿透实测。
4. **维护者工具属性**：项目本身就是为「减轻 agent 维护者的评审 / 分流 / 发布负担」设计的，与 Codex for OSS 的资助目标同向。

---

## 4. 影响力证据（填真实数据，宁少勿假）

| 指标 | 数据 | 怎么拿 |
|---|---|---|
| GitHub stars | 0（截至 2026-12-16） | github.com/rzj5/dsh-hooks |
| Forks / 贡献者数 | 0 / 1（维护者本人） | 仓库 Insights |
| npm 周下载量 | 本项目尚未发布到 npm（30 天日均 ≈ 0）；注：npm 上 `dsh-hooks` 是他人同名包 v0.14.x（maintainer peterbon），与本仓库无关，切勿冒用其数据 | registry.npmjs.org/dsh-hooks |
| 被依赖 / 被引用项目 | 0（npm 同名包冲突，见第 8 节；本项目尚无 adopter） | GitHub 搜索 |
| 外部 issue / discussion | 0 | Issues 页 |
| 真实用户 testimonial | 暂无 | 待第 3 周收集 |

> 若这些数字暂时很小，先执行 `COMMUNITY-GROWTH-30D.md` 再提交。空手申请通过率极低。

---

## 5. OpenAI API / Codex 使用场景（审核最看重的一段）

分两条线写，都要具体，避免「用来提升效率」这种空话。

### A. 用 Codex / API 做本项目的维护工作流（与资助目标直接对齐）

- **PR 审查与回归把关**：每个 PR 用 Codex 审查钩子语义、`ACTION_SUPPORT` 白名单与规则正则，
  自动指出可能破坏洋葱链语义的改动；发布前跑 `npm test` + 探针评测并生成摘要。
- **Issue 分流**：把 issue 自动分类为 bug / 规则配置问题 / 宿主适配问题 / 文档问题，
  起草复现步骤与最小复现仓库，减轻单人维护负担。
- **发布自动化**：从 conventional commits 生成 `CHANGELOG.md` 条目、迁移说明与 CITATION 版本，
  维护 npm / GitHub Release 双通道。
- **文档与示例维护**：为新增事件 / 动作生成适配示例与多语言 README 段落，保持 docs 与代码同步。

### B. 项目自身用 OpenAI API 做技术能力

- **拒答判定族的数据构建与定标**：用 API 批量生成 / 改写语义真值集（正例：多语言拒答与软戒备；
  负例：引述他人拒答、长文中的「不支持」等），人工复核后跑 A/B 定标，持续压 P/R/F1。
- **guardrail 规则的自动生成与对抗验证**：用 API 从威胁模型生成越权命令、路径穿越、拆字绕过等探针，
  回归验证 `guard` 与 `normPath` 不退化。
- **宿主适配代码生成**：输入宿主事件文档，让模型起草映射表与桥接代码，维护者审核后合入 `docs` 适配表。

> 填写表单时把上面挑 2–3 条最贴合你真实计划的写进去，并说明「每月 API 额度大致怎么分配」。

---

## 6. 拿到额度后 6 个月计划（表单常问）

| 阶段 | 目标 |
|---|---|
| M1–M2 | 用 Codex 落地 PR 审查 + issue 分流自动化，把均 PR 处理时间压一半；补齐 3 个主流宿主适配 |
| M3–M4 | 用 API 扩充拒答真值集到 200+ 条、发布 v1.0 判定族；写一篇可复核的 benchmark 报告 |
| M5–M6 | 建立贡献者 onboarding 与规则市场（社区 YAML 规则集），把维护从单人变成社区协作 |

---

## 7. 申请表单逐项文案（中英对照，按实际字段粘贴）

| 字段 | 建议填写 |
|---|---|
| GitHub 账号 / Profile | `https://github.com/rzj5`（确保公开、有本项目真实贡献记录） |
| 项目链接 | `https://github.com/rzj5/dsh-hooks` |
| 你的角色 | Core maintainer and original author. I design the event model, rule chain and guard semantics, review PRs, triage issues and cut releases. |
| 项目描述（英） | A zero-dependency, programmable hook layer for AI agent runtimes. Seven lifecycle events, YAML rules, delayed triggers, a pre-execute tool-call guard, and a refusal-folding stream filter. Used to add guardrails, executable contracts and observability without forking the host. |
| 为什么对社区重要（英） | Agent frameworks reimplement the same guardrails and observability over and over. This library turns that cross-cutting concern into a reusable, host-agnostic layer with a documented threat model, formal action whitelist and measured refusal-detection quality. It lowers the maintenance cost of keeping agent tool-calling safe. |
| API 使用场景（英） | I would use Codex/API credits for: (1) automated PR review and regression checks on the rule chain and regex判定族; (2) issue triage and minimal-repro drafting; (3) generating and validating refusal-detection truth sets and adversarial probes; (4) release notes and multi-language docs generation. These are concrete, recurring maintainer workflows, not experiments. |
| 用户 / 影响力 | 早期项目：0 star / 0 fork / 0 外部 issue，`node examples/quickstart.mjs` 为可运行价值证据（见第 8 节） |

---

## 8. 当前真实状态（诚实申报，2026-12-16 核验）

- GitHub 公开仓库：https://github.com/rzj5/dsh-hooks（2 commits，tag + Release v0.5.0，34+ 文件）
- 真实指标：stars 0 / forks 0 / 外部 issue 0 / npm 下载 0（本项目）
- 可运行价值证据：`node examples/quickstart.mjs` 一条命令跑通 7 事件接入、NET_DENIED / PATH_DENIED 硬闸、system 契约注入、拒答判定，5 条断言全过
- 工程证据：`npm test` 全绿；73 条真值集 F1 0.933 可复现（`node test/probes/ab-eval.mjs`）
- 风险：影响力数据目前为 0，Codex for OSS 面向 widely-used 项目，此刻提交大概率因「缺乏社区使用证据」被拒。先跑 `COMMUNITY-GROWTH-30D.md` 做出真实 adopter / star / issue，再提交。

## 9. 提交前最后检查

- [ ] 仓库公开、账号可核验、README 首页就能看懂「做什么 / 谁在用 / 怎么用」
- [ ] 第 4 节没有编造数字，每个数字都有链接
- [ ] 第 5 节的 API 场景写的是**你真的会做**的事
- [ ] LICENSE / CITATION / CHANGELOG / CONTRIBUTING齐全（本仓库已有）
- [ ] 申请文案里没有夸大（「critical infrastructure」要有证据支撑）

> 策略提醒：Codex for OSS 面向「widely used / critical」项目。如果你现在用户量还小，
> 先按 `COMMUNITY-GROWTH-30D.md` 做出可核验的影响力，再提交，成功率会高一个量级。
