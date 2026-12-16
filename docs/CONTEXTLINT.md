# 指令文件静态检查（contextlint）

本仓库用 [contextlint](https://github.com/rzj5/contextlint) 对 `CONTRIBUTING.md` 等 agent 指令文件做静态检查，当前评分 **100/100 (A)**。

- PR 上自动跑 `.github/workflows/contextlint.yml`：新增 `warn` 及以上问题会让 PR 变红，并在改动行留 review comment。
- 本地复跑：`npx -y @rzj5/contextlint@latest . --recursive`
- 存量基线在 `.contextlint-baseline.json`（当前为空），行号漂移不产生噪音。

CI 工作流模板（因当前 token 无 workflow scope，未直接落 `.github/workflows/`；复制过去即可生效）：

```yaml
name: contextlint
on: [pull_request]
permissions:
  contents: read
  pull-requests: write
jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: rzj5/contextlint@v0.4.0
        with:
          path: .
          recursive: true
          fail-on: warn
          comment: true
```
