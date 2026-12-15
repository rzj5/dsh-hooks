# 30 天影响力增长清单（为 Codex for OSS 申请铺路）

> 申请通过的决定性变量不是代码量，是「可核验的真实用户信号」。
> 本仓库代码已成熟，缺的是身份统一 + 用户 + 分发。按周执行，每周留证据截图 / 链接。

---

## 第 0 天：身份与仓库整理（半天）

1. 定申请主体仓库：用你本人 GitHub 账号下、你维护的公开仓库。
   - 若沿用 `dsh-hooks`：改 `package.json` 的 `author` / `homepage` / `repository` 为你的账号，
     同步 `CITATION.cff`、`README.md` badge、GitHub Pages 地址，force 统一。
   - 若另起新仓库：保留技术内核，重写 README 叙事为「AI Agent 护栏层」，用你自己的账号。
2. `git tag v0.5.0` 并发布 GitHub Release，附 `CHANGELOG.md` 摘要与 npm 包。
3. README 顶部补一个「Who uses it」区块（哪怕先写「Adopters: [FILL]」，有真实 adopter 再填）。
4. 确认 `CONTRIBUTING.md` / `SECURITY.md` / LICENSE 齐全（本仓库已具备）。

---

## 第 1 周：把「有用」变成可传播的内容

| 动作 | 产出 | 证据 |
|---|---|---|
| 写一篇技术文章 | 《给 AI Agent 装一层护栏：7 个事件、1 个硬闸》，讲提示注入 + 越权工具调用 + 拒答折叠 | 掘金 / 知乎 / 公众号链接 |
| 一个可跑的 demo | `examples/` 下加 1 个最小可运行示例：30 行 YAML 拦住 `curl` 外网 | README 截图 / asciinema |
| 一个 benchmark 报告 | 把 73 条真值集的 P/R/F1 复现步骤写成可一键跑的脚本 | `test/probes/` 输出 |
| 明确 API 叙事 | 把 `CODEX-OSS-APPLICATION.md` 第 5 节里你真会做的 2–3 条落成 issue | GitHub issue 链接 |

---

## 第 2 周：分发（拿到第一批 star）

按优先级投，每个平台改写标题，不要原样复制 README：

1. **Hacker News**（news.ycombinator.com）：标题走Show HN: a zero-dependency guardrail layer for AI agents。
2. **Reddit**：r/LocalLLaMA、r/OpenAI、r/programming 各投一次，标题突出「tool-call interception」。
3. **X / Twitter**：发一条 thread，配 demo GIF；@ 相关 Agent 框架作者。
4. **中文社区**：掘金、知乎、V2EX、SegmentFault；发「AI Agent 安全护栏」话题。
5. **npm / awesome 列表**：提交到 `awesome-llm-tools`、`awesome-agent` 类清单（搜 `Add dsh-hooks` 的 PR）。

> 每天回评论、补文档，star 增长的关键是被提问时你在场。

---

## 第 3 周：把用户变成证据

- 邀请 2–3 个朋友 / 同行真的用一次，让他们提 issue 或开 discussion（真实问题，不要刷）。
- 收集 1–2 条 testimonial，注明身份与使用场景。
- 找到第一个外部贡献者：把一条 beginner-friendly 的适配任务标记为 `good first issue`。
- 记录 npm 下载量、star、fork、dependents 曲线（截图存档）。

---

## 第 4 周：提交申请

1. 用第 4 节真实数据填满 `CODEX-OSS-APPLICATION.md`，删掉所有 `[FILL]`。
2. 把第 7 节文案逐字段粘进官方表单：https://openai.com/zh-Hans-CN/form/codex-for-oss/
3. 提交后保留申请文本副本，若被拒可根据反馈补影响力，下一轮再投。

---

## 每日最小动作（15 分钟）

- [ ] 回一条 issue / discussion
- [ ] 改一处文档措辞，让「新用户 30 秒看懂」更容易
- [ ] 在某个平台发一条有价值的回复（不是广告），签名带项目链接
- [ ] 记下当天 star / download 数

---

## 不要做

- 不要刷 star、买 star —— 审核会看账号真实性与贡献历史。
- 不要编造用户数、adopter 名单 —— 核验成本极低，一旦被发现直接拒。
- 不要把别人的项目伪装成自己的 —— 用你本人账号下真实维护的仓库。
